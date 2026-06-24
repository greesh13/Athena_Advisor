// Netlify serverless function — proxies to Claude API
// API key is read from environment variable ANTHROPIC_API_KEY (set in Netlify UI)
// If no key is configured, returns a 503 so the client falls back to templated responses

export const handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return { statusCode: 503, body: JSON.stringify({ error: 'API key not configured' }) };
  }

  let body;
  try {
    body = JSON.parse(event.body);
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: 'Invalid JSON' }) };
  }

  const { question, advisorLabel, tier } = body;
  if (!question || !advisorLabel) {
    return { statusCode: 400, body: JSON.stringify({ error: 'Missing required fields' }) };
  }

  const systemPrompt = `You are ${advisorLabel}, a specialized AI advisor on the Athena financial intelligence platform.
The user has ${tier} entitlement level.
Rules you must follow without exception:
1. All data you reference is synthetic demonstration data. Never present it as real.
2. Do not fabricate regulatory citations, rule numbers, or section references. If uncertain, say so explicitly.
3. End every response with: "SYNTHETIC DATA — DEMO ONLY. This is not investment, legal, or regulatory advice and must not be used for regulatory filings or client-facing materials."
4. Be accurate, professional, and concise. Bank-grade tone.
5. Do not use emojis.`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 600,
        system: systemPrompt,
        messages: [{ role: 'user', content: question }],
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      return { statusCode: 502, body: JSON.stringify({ error: 'Upstream API error', detail: err }) };
    }

    const data = await response.json();
    const answer = data.content?.[0]?.text ?? 'No response generated.';

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ answer }),
    };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};
