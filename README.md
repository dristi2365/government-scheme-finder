# Government Scheme Finder

An AI-powered assistant that helps people discover government schemes they may be eligible for — scholarships, subsidies, health insurance, entrepreneurship loans, and more — based on a few simple questions about themselves.


## Problem

Many people are unaware of government schemes they qualify for simply because information is scattered, hard to search, and not personalized. This tool takes basic user details and instantly surfaces relevant schemes, along with what's needed to apply.

## How It Works

1. User answers a few quick questions: age, income, occupation (student/farmer/business owner/employee/unemployed), gender, disability status.
2. The system matches their profile against a database of government schemes based on eligibility rules (age range, income limit, occupation, gender, disability).
3. Matched schemes are shown with category, benefit details, and required documents.

## Features

- Scheme Finder — instant matching based on user profile
- Document Checklist — what you need to apply for each scheme
- Save Favorites — bookmark schemes to revisit
- AI Chatbot — ask questions about any matched scheme, answered using only that scheme's real data

## Tech Stack

- ML/Matching Logic: Python
- Backend: FastAPI
- Frontend: HTML, CSS, JavaScript
- AI Chatbot: Groq API (openai/gpt-oss-20b)

## Project Structure

```
sajilo-sewa/
├── .env              (GROQ_API_KEY, not committed)
├── ml/
│   ├── matcher.py     (Scheme matching logic)
│   ├── bookmarks.py   (Save/remove/get bookmarked schemes)
│   └── chatbot.py     (Groq-powered scheme Q&A)
├── backend/
│   └── main.py        (FastAPI endpoints: /match, /bookmark, /chatbot)
├── frontend/
│   ├── index.html
│   ├── about.html
│   ├── eligibility.html
│   ├── eligibility.js
│   ├── results.html
│   ├── results.js
│   ├── scheme.html
│   ├── scheme.js
│   ├── main.js
│   └── style.css
├── data/
│   ├── schemes.json    (Scheme database)
│   └── bookmarks.json  (Saved bookmarks, auto-generated)
└── README.md
```

## Team

Team Star — OrchidHackX 2026
- Dristi — ML / Scheme Matching Logic
- Purnima — Backend (FastAPI)
- Sweta — Frontend

## Status

Core scheme finder, bookmarking, and AI chatbot working end-to-end.