from fastapi import FastAPI
from ml.matcher import load_schemes, match_schemes

app = FastAPI()

@app.post("/match")
def get_matches(user_profile: dict):
    schemes = load_schemes()
    results = match_schemes(user_profile, schemes)
    return {"matches": results}