/**
 * 最小 OpenAI 兼容的 JSON 补全封装。
 * 兼容 DeepSeek / Moonshot / 通义 / OpenAI / 自建网关 —— 换 LLM_BASE_URL 即可。
 */

export function llmConfig() {
  return {
    baseUrl: (process.env.LLM_BASE_URL || 'https://api.deepseek.com/v1').replace(/\/+$/, ''),
    apiKey: process.env.LLM_API_KEY || '',
    model: process.env.LLM_MODEL || 'deepseek-chat',
  };
}

const stripFence = (s) =>
  String(s)
    .replace(/^\s*```(?:json)?\s*/i, '')
    .replace(/\s*```\s*$/, '')
    .trim();

export async function chatJSON({ system, user, temperature = 0.3, maxTokens = 2200, timeout = 120_000 }) {
  const { baseUrl, apiKey, model } = llmConfig();
  if (!apiKey) throw new Error('缺少 LLM_API_KEY');

  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), timeout);
  try {
    const body = {
      model,
      temperature,
      max_tokens: maxTokens,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
    };
    let res = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: { authorization: `Bearer ${apiKey}`, 'content-type': 'application/json' },
      body: JSON.stringify(body),
      signal: ctl.signal,
    });

    // 有些兼容端点不认 response_format，去掉再试一次
    if (res.status === 400 || res.status === 422) {
      delete body.response_format;
      res = await fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers: { authorization: `Bearer ${apiKey}`, 'content-type': 'application/json' },
        body: JSON.stringify(body),
        signal: ctl.signal,
      });
    }

    const text = await res.text();
    if (!res.ok) throw new Error(`LLM HTTP ${res.status}: ${text.slice(0, 300)}`);

    let data;
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error(`LLM 返回不是 JSON: ${text.slice(0, 200)}`);
    }
    const content = data?.choices?.[0]?.message?.content;
    if (!content) throw new Error('LLM 返回为空');
    try {
      return JSON.parse(stripFence(content));
    } catch {
      throw new Error(`LLM 输出无法解析: ${String(content).slice(0, 200)}`);
    }
  } finally {
    clearTimeout(timer);
  }
}
