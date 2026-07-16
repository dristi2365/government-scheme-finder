from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from ml.matcher import load_schemes, match_schemes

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