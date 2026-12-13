/* Builds a survey board from a question the game master typed.
   Runs on Vercel as a serverless function so the API key stays off the phone.
   Needs ANTHROPIC_API_KEY set in the project's environment variables. */

const MODEL = 'claude-sonnet-4-5-20250929';

const SYSTEM = `You build answer boards for a Filipino survey game show, in the Family Feud format.

Given a question, return the answers a hundred Filipinos would most likely give, ranked by how many would say each one.

Rules:
- Answer in the language the question is asked in. A Tagalog or Taglish question gets Tagalog or Taglish answers, spelled the way Filipinos actually write them.
- Answers are what real people would say out loud, not a tidy or complete list. Everyday and obvious beats clever.
- Points are the share out of 100 who gave that answer, highest first, totalling 90 to 100.
- No answer may be a subset of another. If one would always be matched by another, merge them.
- An answer already named in the question still counts if people would say it.
- For each answer give aliases: other wordings, slang, English or Tagalog equivalents, common misspellings, and the specific brands or examples people would say instead of the general word. These decide whether a player's guess is accepted, so be generous and concrete.
- Keep each answer under 30 characters so it fits a TV tile.

Return nothing but JSON:
{"answers":[{"t":"Board text","p":30,"a":["alias","alias"]}]}`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'POST only' });
    return;
  }

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) {
    res.status(500).json({ error: 'ANTHROPIC_API_KEY is not set on this deployment.' });
    return;
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const question = (body.question || '').toString().trim().slice(0, 300);
  const count = Math.min(Math.max(parseInt(body.count, 10) || 6, 3), 8);

  if (!question) {
    res.status(400).json({ error: 'No question given.' });
    return;
  }

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': key,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 1200,
        system: SYSTEM,
        messages: [{
          role: 'user',
          content: `Question: ${question}\n\nGive exactly ${count} answers.`
        }]
      })
    });

    if (!r.ok) {
      const detail = await r.text();
      res.status(502).json({ error: 'The model call failed.', detail: detail.slice(0, 400) });
      return;
    }

    const data = await r.json();
    const text = (data.content || []).map(c => c.text || '').join('');
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) {
      res.status(502).json({ error: 'The model did not return a board.' });
      return;
    }

    const parsed = JSON.parse(match[0]);
    const answers = (parsed.answers || [])
      .filter(a => a && a.t)
      .slice(0, count)
      .map(a => ({
        t: String(a.t).slice(0, 40),
        p: Math.max(1, Math.min(99, parseInt(a.p, 10) || 1)),
        a: Array.isArray(a.a) ? a.a.map(x => String(x).slice(0, 40)).slice(0, 14) : []
      }));

    if (!answers.length) {
      res.status(502).json({ error: 'The model returned an empty board.' });
      return;
    }

    res.status(200).json({ question, answers });
  } catch (err) {
    res.status(500).json({ error: 'Could not build the board.', detail: String(err).slice(0, 200) });
  }
}
