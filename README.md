# PlainTalk AI

**Complex words. Clear meaning.**

PlainTalk AI is an AI-powered document simplifier that transforms complicated official text into clear, easy-to-understand explanations.

Paste a college circular, official notice, policy, or other complex text and get a simplified explanation in English or Tanglish.

## Live Demo

[Try PlainTalk AI](https://plain-talk-ai-ten.vercel.app)

## Preview

![PlainTalk AI Screenshot](./screenshot.png)

## Features

- **Simple Explanations:** Converts complex text into easy-to-understand language.
- **English and Tanglish:** Choose between simple English and conversational Tamil-English.
- **Key Point Extraction:** Highlights the important information in a document.
- **Important Details:** Identifies dates, amounts, fees, penalties, and conditions.
- **Actionable Next Steps:** Explains what the reader needs to do.
- **Streaming Responses:** Displays AI-generated explanations as they arrive.
- **Input Validation:** Checks empty input and enforces a 10,000-character limit.
- **Responsive Interface:** Clean interface designed for different screen sizes.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework and backend API routes |
| React | Frontend UI |
| Tailwind CSS | Styling |
| Google Gemini API | AI-powered document simplification |
| Vercel | Deployment and hosting |

## How It Works

1. The user pastes complex document text.
2. The user selects Simple English or Tanglish.
3. The frontend sends the text and language preference to the backend API.
4. The backend securely communicates with the Gemini API.
5. Gemini generates a structured explanation.
6. The response streams back to the frontend.

## Explanation Format

PlainTalk AI organizes the response into four sections:

- **Simple meaning** – The document explained in everyday language.
- **Key points** – The most important information.
- **Important dates and amounts** – Deadlines, fees, penalties, and other relevant details.
- **What you need to do** – Practical next steps.

## Getting Started

### Prerequisites

- Node.js
- npm
- Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/Srimaha02/PlainTalk-AI.git
cd PlainTalk-AI
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_supported_gemini_model
```

Replace the placeholder values with your actual Gemini API credentials.

**Never commit your API key to GitHub.**

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Create a production build

```bash
npm run build
```

## API Endpoint

### POST `/api/simplify`

Accepts document text and a preferred explanation language.

Example request:

```json
{
  "text": "Your complicated document text here",
  "language": "English"
}
```

Supported languages:
- `English`
- `Tanglish`

The endpoint validates input and returns a streamed text response.

## Important Note

PlainTalk AI is designed to improve document understanding, not replace official advice. AI-generated explanations may contain mistakes. Always verify important dates, amounts, obligations, and decisions against the original document.

## Future Improvements

- PDF and document upload support
- Downloadable simplified summaries
- More regional language options
- Document history and saved explanations

---

**Built with curiosity and a goal to make complicated information easier to understand.**

