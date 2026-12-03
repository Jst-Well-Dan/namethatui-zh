/**
 * 上游更新监控（只检查，不改站点）。
 *
 * 用法：
 *   node tools/upstream-watch.mjs                # 只检查，不写快照
 *   node tools/upstream-watch.mjs --update       # 检查并更新 tools/upstream-snapshot.json
 *   node tools/upstream-watch.mjs --markdown out.md --json out.json
 *
 * 退出码：0 = 无变化；2 = 有变化；3 = 抓取失败
 */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, collect, fetchTermRefs, writeSnapshot, mdReport } from './lib/upstream.mjs';

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name, def = '') => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
};

function localTotal() {
  let n = 0;
  for (const f of fs.readdirSync(path.join(ROOT, 'data')).filter((x) => x.startsWith('terms-'))) {
    n += (fs.readFileSync(path.join(ROOT, 'data', f), 'utf8').match(/"slug":\s*"/g) || []).length;
  }
  return n;
}

async function main() {
  // --changed-slugs 的 stdout 只留 slug 列表，日志走 stderr，方便 $(...) 直接消费
  const log = flag('--changed-slugs') ? (...a) => console.error(...a) : (...a) => console.log(...a);
  const now = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
  let c;
  try {
    c = await collect();
  } catch (e) {
    console.error(`[upstream] 抓取失败：${e.message || e}`);
    process.exitCode = 3;
    return;
  }

  const added = [];
  if (!c.isBaseline) {
    for (const slug of c.addedSlugs.slice(0, 12)) added.push(await fetchTermRefs(slug));
  }
  const changed = !c.isBaseline && added.length + c.removed.length + c.newPages.length + c.changedSlugs.length > 0;

  log(
    `[upstream] 词条 ${c.remote.terms.length}（web ${c.remote.terms.filter((s) => s.startsWith('web/')).length} / macos ${
      c.remote.terms.filter((s) => s.startsWith('macos/')).length
    }）`
  );
  log(
    `[upstream] 新增 ${added.length} · 修改 ${c.changedSlugs.length} · 移除 ${c.removed.length} · 新页面 ${c.newPages.length} · RSS 新公告 ${c.feedNew.length}`
  );
  if (!c.hasLastmodBaseline && c.snapshot) {
    log('[upstream] 快照还没有 lastmod 基线，本次只建基线（--update 生效），不报「修改」');
  }
  if (added.length) log(`[upstream] 新增：${added.map((a) => a.slug).join(', ')}`);
  if (c.changedSlugs.length) log(`[upstream] 修改：${c.changedSlugs.join(', ')}`);

  // CI 用：只打印「需要复查 demo 的 slug」，逗号分隔
  if (flag('--changed-slugs')) {
    const list = [...c.changedSlugs, ...added.map((a) => a.slug)];
    if (list.length) process.stdout.write(list.join(','));
    process.exitCode = changed ? 2 : 0;
    return;
  }

  const md = mdReport({
    now,
    base: c.base,
    added,
    removed: c.removed,
    renamed: [],
    newPages: c.newPages,
    changed: c.changedSlugs,
    feedNew: c.feedNew,
    failed: added.filter((a) => !a.ok),
    remoteTotal: c.remote.terms.length,
    localTotal: localTotal(),
  });

  const mdOut = opt('--markdown');
  if (mdOut) fs.writeFileSync(mdOut, md, 'utf8');
  const jsonOut = opt('--json');
  if (jsonOut) {
    fs.writeFileSync(
      jsonOut,
      JSON.stringify(
        { now, base: c.base, changed, changedSlugs: c.changedSlugs, added: added.map((a) => a.slug), removed: c.removed, newPages: c.newPages },
        null,
        2
      ),
      'utf8'
    );
  }

  if (flag('--update')) {
    writeSnapshot({ now, remote: c.remote, previous: c.snapshot, feedBySlug: c.feedBySlug });
    log('[upstream] 快照已更新');
  }

  process.exitCode = changed ? 2 : 0;
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 3;
});
