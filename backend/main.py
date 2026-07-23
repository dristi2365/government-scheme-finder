from dotenv import load_dotenv
load_dotenv()

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from ml.matcher import load_schemes, match_schemes
from ml.bookmarks import add_bookmark, remove_bookmark, get_bookmarked_schemes
from ml.chatbot import explain_scheme

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/match")
def get_matches(user_profile: dict):
    schemes = load_schemes()
    results = match_schemes(user_profile, schemes)
    return {"matches": results}

@app.post("/bookmark/{scheme_id}")
def bookmark_scheme(scheme_id: str):
    updated = add_bookmark(scheme_id)
    return {"bookmarks": updated}

@app.delete("/bookmark/{scheme_id}")
def unbookmark_scheme(scheme_id: str):
    updated = remove_bookmark(scheme_id)
    return {"bookmarks": updated}

@app.get("/bookmarks")
def get_bookmarks():
    schemes = load_schemes()
    saved = get_bookmarked_schemes(schemes)
    return {"bookmarked_schemes": saved}

@app.post("/chatbot/{scheme_id}")
def chatbot_query(scheme_id: str, payload: dict):
    schemes = load_schemes()
    scheme = next((s for s in schemes if s["id"] == scheme_id), None)

    if not scheme:
        return {"error": "Scheme not found"}

    question = payload.get("question", "")
    if not question:
        return {"error": "No question provided"}

    answer = explain_scheme(scheme, question)
    return {"answer": answer}