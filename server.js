require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '20mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// ── Groq Vision API proxy ──────────────────────────────────────────────────
app.post('/api/extract', async (req, res) => {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'GROQ_API_KEY is not set. Add it to your .env file.' });
  }

  const { imageBase64, mimeType } = req.body;
  if (!imageBase64) {
    return res.status(400).json({ error: 'No image data received.' });
  }

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'meta-llama/llama-4-scout-17b-16e-instruct',
        max_tokens: 4096,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image_url',
                image_url: { url: `data:${mimeType || 'image/jpeg'};base64,${imageBase64}` }
              },
              {
                type: 'text',
                text: `You are an expert OCR and document analysis assistant. Extract ALL text from this image.

Return ONLY this JSON (no markdown, no extra text):
{
  "full_text": "all extracted text preserving line breaks with \\n",
  "tables": [
    {
      "headers": ["Col1", "Col2"],
      "rows": [["val1", "val2"]]
    }
  ],
  "summary": "one sentence describing what this document is",
  "confidence": "high|medium|low"
}

Rules:
- Extract every word, number, symbol visible
- Preserve original line breaks
- If tables exist extract them; otherwise return empty array []
- full_text must contain everything even if tables exist`
              }
            ]
          }
        ]
      })
    });

    if (!response.ok) {
      const err = await response.text();
      return res.status(response.status).json({ error: `Groq API error: ${err}` });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || '';

    try {
      const cleaned = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      const parsed = JSON.parse(cleaned);
      return res.json(parsed);
    } catch {
      return res.json({ full_text: content, tables: [], summary: '', confidence: 'medium' });
    }

  } catch (err) {
    return res.status(500).json({ error: `Server error: ${err.message}` });
  }
});

app.get('/{*path}', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`TextLens running on http://localhost:${PORT}`);
});
