# Roll2Route

## Problem
My college shares exam and practical schedules as several PDFs in our official WhatsApp group. Searching through them is frustrating, and students can even miss an exam listed in a different PDF.

## What it does
A student sends their 13-digit AKTU roll number to a Telegram bot, which replies with the subject and room for every matching exam in the loaded seating plan.

## Tech used
- Python and Google Gemini to extract data from PDFs
- Node.js, Telegraf and Express
- MongoDB Atlas with Mongoose

## How to run
1. `npm install`
2. Create `.env`:
   ```
   MONGO_URI=
   TELEGRAM_BOT_TOKEN=
   PORT=        # optional, default 3000
   ```
3. Add data as `seating_plan.json`. To extract it from a PDF, install `google-genai` and `PyPDF2`, set `GEMINI_API_KEY`, set the PDF filename in `extract.py`, then run `python extract.py`.
4. To try it with fake data: `node seed.js sample_data.json` (use a test database, as this replaces all records).
5. `node seed.js` (replaces all existing records)
6. `node index.js`

## Known limitations
- Date and timing are not shown yet.
- Handles one seating plan at a time.
- AI extraction is not verified, so rows may be missed or wrong. Check the official notice.
- No automated tests.

## How I used AI
I built the first version by prompting AI. I then worked through the bot and loading script with AI guidance, and fixed multiple exams and unsafe data replacement. I have not yet reviewed `extract.py` in the same way. Gemini also reads the PDFs.