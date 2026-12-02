#!/usr/bin/env node
/**
 * 把上游更新报告发到邮箱（可选步骤）。
 * 有 RESEND_API_KEY 才发，没有就安静跳过，不影响 workflow。
 *
 * 需要的 secrets：
 *   RESEND_API_KEY  Resend 的 API key（免费额度够用）
 *   MAIL_TO         收件人，多个用逗号分隔
 *   MAIL_FROM       发件人，如 "NameThatUI Watch <watch@yourdomain.com>"
 *                   没验证域名时用 onboarding@resend.dev（只能发给注册邮箱）
 */
import fs from 'node:fs';

const key = process.env.RESEND_API_KEY;
const to = (process.env.MAIL_TO || '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);
const from = process.env.MAIL_FROM || 'NameThatUI Watch <onboarding@resend.dev>';
const reportPath = process.argv[2] || 'upstream-report.md';

if (!key) {
  console.log('[mail] 未配置 RESEND_API_KEY，跳过邮件');
  process.exit(0);
}
if (!to.length) {
  console.log('[mail] 未配置 MAIL_TO，跳过邮件');
  process.exit(0);
}

const md = fs.readFileSync(reportPath, 'utf8');
const firstLine = md.split('\n').find((l) => l.trim()) || '上游更新';
const subject = firstLine.replace(/^#\s*/, '');

const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const repo = process.env.GITHUB_REPOSITORY || 'Jst-Well-Dan/namethatui-zh';
const runUrl = process.env.GITHUB_RUN_ID
  ? `https://github.com/${repo}/actions/runs/${process.env.GITHUB_RUN_ID}`
  : `https://github.com/${repo}/actions`;

const html = `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Microsoft YaHei',sans-serif;font-size:14px;line-height:1.7;color:#17181a">
  <p style="margin:0 0 12px"><b>${esc(subject)}</b></p>
  <pre style="white-space:pre-wrap;background:#f6f7f9;border:1px solid #e6e7e9;border-radius:8px;padding:12px;font-size:12.5px;line-height:1.6;font-family:ui-monospace,SFMono-Regular,Consolas,monospace">${esc(
    md
  )}</pre>
  <p style="margin:12px 0 0;font-size:12px;color:#6b7078">
    处理流程：改 <code>content/chunk-*.json</code> → <code>python build.py</code> → push。
    <a href="${runUrl}">查看本次 workflow</a>
  </p>
</div>`;

const res = await fetch('https://api.resend.com/emails', {
  method: 'POST',
  headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
  body: JSON.stringify({ from, to, subject: `[namethatui-zh] ${subject}`, html, text: md }),
});

const body = await res.text();
if (!res.ok) {
  console.error(`[mail] 发送失败 HTTP ${res.status}: ${body}`);
  process.exit(1);
}
console.log(`[mail] 已发送给 ${to.join(', ')}`);
