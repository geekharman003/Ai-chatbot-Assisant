# AI Chatbot

A simple Next.js chatbot app with a conversation sidebar, Google Gemini integration, and MongoDB persistence.

## Features

- Responsive chat UI built with Next.js and Tailwind CSS
- Sidebar for recent conversations and new chat creation
- AI response generation via Google Gemini (`@google/genai`)
- MongoDB storage for chat history
- Server-side API routes for chat and conversation retrieval

## Tech Stack

- Next.js 16
- React 19
- Tailwind CSS 4
- MongoDB
- Google Gemini AI via `@google/genai`
- `lucide-react` for icons

## Getting Started

### Prerequisites

- Node.js installed
- MongoDB database available
- Google AI credentials configured for `@google/genai`

### Install dependencies

```bash
npm install
```

### Environment variables

Create a `.env` file in the project root with:

```env
MONGO_URI=<your-mongodb-connection-string>
GOOGLE_API_KEY=<your-google-api-key-or-service-account-credentials>
```

### Run locally

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Project Structure

- `src/app/page.js` - main chat UI and sidebar components
- `src/app/api/chat/route.js` - chat endpoint that sends queries to Gemini and stores results
- `src/app/api/conversations/route.js` - endpoint to fetch stored conversations
- `src/lib/db.js` - MongoDB connection helper
- `src/services/geminiService.js` - Google Gemini integration service

## Scripts

- `npm run dev` - start development server
- `npm run build` - build production app
- `npm run start` - start production server

## Notes

- The app currently stores chats in MongoDB using the `chats` collection.
- The UI supports opening and closing the sidebar, starting new chats, and viewing saved messages.
