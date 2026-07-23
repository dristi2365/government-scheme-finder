# Government Scheme Finder
 
An AI-powered assistant that helps people discover government schemes they may be eligible for — scholarships, subsidies, health insurance, entrepreneurship loans, and more — based on a few simple questions about themselves.
 
 
## Problem
 
Many people are unaware of government schemes they qualify for simply because information is scattered, hard to search, and not personalized. This tool takes basic user details and instantly surfaces relevant schemes, along with what's needed to apply.
 
## How It Works
 
1. User answers a few quick questions: age, income level, occupation (student/farmer/business owner), gender, disability status, etc.
2. The system matches their profile against a database of government schemes.
3. Matched schemes are shown with eligibility reasoning, required documents, and application steps.
## Features
 
- 🔍 **Scheme Finder** — instant matching based on user profile
- 📄 **Document Checklist** — what you need to apply for each scheme
- 🗂️ **Application Guide** — step-by-step process per scheme
- ⭐ **Save Favorites** — bookmark schemes to revisit
- 🤖 **AI Chatbot** *(stretch goal)* — ask questions about any scheme in plain language
## Tech Stack
 
- **ML/Matching Logic**: Python
- **Backend**: FastAPI
- **Frontend**: HTML, CSS and JavaScript
- **AI Chatbot**: LLM API (OpenAI/Gemini) — stretch goal
## Project Structure
 
```
government-scheme-finder/
├── ml/            # Scheme matching logic
├── backend/       # FastAPI endpoints
├── frontend/      # Streamlit UI
├── data/          # Scheme database (JSON/CSV)
└── README.md
```
 
## Team
 
**Team** 
- Dristi — ML / Scheme Matching Logic
- Purnima — Backend (FastAPI)
- Sweta — Frontend

## Status
 
🚧 In development 
