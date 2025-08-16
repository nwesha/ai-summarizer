import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import { z } from 'zod';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Groq from 'groq-sdk';

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(express.static(path.join(__dirname, '..', 'public')));

// ---------- validation
const summarizeSchema = z.object({
  transcript: z.string().min(1, 'Transcript required'),
  prompt: z.string().min(1, 'Prompt required')
});
const shareSchema = z.object({
  recipients: z.array(z.string().email()).min(1, 'At least one recipient'),
  subject: z.string().min(1),
  body: z.string().min(1)
});

// ---------- routes
app.post('/api/summarize', async (req, res) => {
  try {
    const { transcript, prompt } = summarizeSchema.parse(req.body);

    const messages = [
      {
        role: 'system',
        content:
          'You produce concise, structured meeting summaries. Prefer bullet points and headings. If action items exist, list them with owner and due date. Follow any user instruction carefully.'
      },
      {
        role: 'user',
        content: `INSTRUCTION:\n${prompt}\n\nTRANSCRIPT:\n${transcript}`
      }
    ];

    const completion = await client.chat.completions.create({
  model: 'llama3-8b-8192',
  messages: [
    { role: 'system', content: 'You produce concise...' },
    { role: 'user',
      content: `INSTRUCTION:\n${prompt}\n\nTRANSCRIPT:\n${transcript}`
    }
  ]
});

    const summary = completion.choices?.[0]?.message?.content ?? '';
    res.json({ summary });
  } catch (err) {
    console.error('Summarize error:', err);
    res.status(400).json({ error: err.message || 'Failed to summarize' });
  }
});

app.post('/api/share', async (req, res) => {
  try {
    const { recipients, subject, body } = shareSchema.parse(req.body);

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    const info = await transporter.sendMail({
      from: process.env.FROM_EMAIL,
      to: recipients.join(','),
      subject,
      text: body
    });

    res.json({ ok: true, id: info.messageId });
  } catch (err) {
    console.error('Share error:', err);
    res.status(400).json({ error: err.message || 'Failed to send email' });
  }
});

// Fallback to SPA index
app.get('*', (_, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
