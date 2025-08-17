# AI-Powered Meeting Notes Summarizer and Sharer

## Project Overview
The goal of this project is to build a **full-stack application** that allows users to:
1. Upload a text transcript (meeting notes, call transcript, etc.).
2. Provide a **custom instruction/prompt** for summarization (e.g., "Summarize in bullet points for executives").
3. Generate a structured summary using an **AI model via Groq API**.
4. Edit the generated summary before sharing.
5. Share the final summary via **email** to multiple recipients.

The application prioritizes **functionality over design** with a simple frontend.

---

## Tech Stack

### Backend
- **Node.js** + **Express.js** → For building REST APIs.
- **Groq SDK** → To interact with AI models for summarization.
- **Nodemailer** → To send emails.
- **Zod** → For input validation.
- **dotenv** → To manage environment variables.

### Frontend
- **HTML, CSS, JavaScript (Vanilla)** → Extremely minimal, focused on functionality.
- Communicates with backend APIs via `fetch()`.

### Deployment
- **Render** (or alternatives like Railway/Heroku) → For deploying backend and serving frontend.
- Environment variables (API keys, SMTP credentials) are securely stored in Render’s dashboard.

### Email Service
- **Gmail SMTP** → Used for sending emails to any recipient.
- Requires enabling **App Passwords** for secure login (instead of using normal Gmail password).
- SMTP credentials are stored in `.env`.

---

## Project Flow

### 1. Upload Transcript & Provide Prompt
- User pastes or uploads transcript text.
- User enters a custom prompt (e.g., *"Highlight only action items"*).

### 2. AI Summarization
- Request sent to backend `/api/summarize`.
- Backend validates input with **Zod**.
- Backend sends structured system + user prompt to **Groq API** (`llama3-8b-8192`).
- Response summary is returned and displayed.

### 3. Edit Summary
- User can edit the AI-generated summary in a text box before sharing.

### 4. Share Summary via Email
- User enters recipient emails and subject.
- Backend `/api/share` uses **Nodemailer** with Gmail SMTP App Password.
- Emails are sent to recipients.

---

## Process & Decisions

1. **AI Model Selection:**
   - Chose **Groq (llama3-8b-8192)** for fast and accurate summarization.
   - System prompt enforces structured output with bullet points and action items.

2. **Validation:**
   - Used **Zod** to validate transcripts, prompts, recipients, and email content.
   - Prevents empty inputs and ensures valid email formatting.

3. **Email Service:**
   - Initially tested with Mailtrap (sandboxed, not good for real recipients).
   - Switched to **Gmail SMTP** for reliable sending to any email.

4. **Frontend Simplicity:**
   - No frameworks used (like React/Next.js) since requirement was minimal frontend.
   - Used plain HTML + JS for easy deployment.

5. **Deployment Strategy:**
   - Backend + Frontend hosted together on Render.
   - Express serves static `index.html` and routes for APIs.
   - Environment variables handled in Render dashboard.

---

## Security Considerations
- `.env` file excluded using `.gitignore`.
- API keys and SMTP credentials stored securely in environment variables.
- Input validation prevents malformed or empty requests.

---

## Next Steps & Possible Improvements
- Add support for **file upload (PDF/DOCX)** → Auto-extract text.
- Add **history & saved summaries** for users.
- Implement **user authentication** (optional).
- Improve UI with React/Tailwind.
- Add **multi-language summarization** support.

---

## Conclusion
This application demonstrates a **full-stack AI-powered meeting notes summarizer and sharer** with:
- AI summarization (Groq API).
- Editable summaries.
- Email sharing (Gmail SMTP).
- Simple frontend for quick usability.
- Deployable on Render with secure configuration.

It fulfills the requirements of being **functional, deployable, and production-ready** with minimal frontend complexity.
