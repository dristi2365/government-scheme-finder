import json
from pathlib import Path


def load_schemes(path="data/schemes.json"):
    with open(Path(path), "r", encoding="utf-8") as f:
        return json.load(f)


def match_schemes(user_profile, schemes):
    matches = []

    for scheme in schemes:
        failed_reasons = []

        # Age check
        min_age = scheme.get("min_age", 0)
        max_age = scheme.get("max_age", 200)
        if not (min_age <= user_profile["age"] <= max_age):
            failed_reasons.append("age")

        # Gender check (only if scheme specifies one)
        if "gender" in scheme:
            if user_profile.get("gender") != scheme["gender"]:
                failed_reasons.append("gender")

        # Occupation check (only if scheme specifies a list)
        if "occupation" in scheme:
            if user_profile.get("occupation") not in scheme["occupation"]:
                failed_reasons.append("occupation")

        # Income check (only if scheme has a max_income limit)
        if "max_income" in scheme:
            if user_profile.get("income", 0) > scheme["max_income"]:
                failed_reasons.append("income")

        # Disability check (only if scheme requires it)
        if scheme.get("disability_required"):
            if not user_profile.get("disability", False):
                failed_reasons.append("disability")

        # Ethnicity check (only if scheme requires specific ethnicity)
        if "ethnicity_required" in scheme:
            if user_profile.get("ethnicity") not in scheme["ethnicity_required"]:
                failed_reasons.append("ethnicity")

        # Marital status check (only if scheme requires it)
        if "marital_status_required" in scheme:
            if user_profile.get("marital_status") not in scheme["marital_status_required"]:
                failed_reasons.append("marital_status")

        # If nothing failed, it's a match
        if not failed_reasons:
            matches.append(scheme)

    return matches


if __name__ == "__main__":
    schemes = load_schemes()

    test_user = {
        "age": 20,
        "gender": "female",
        "occupation": "student",
        "income": 150000,
        "disability": False
    }

    results = match_schemes(test_user, schemes)
    print(f"Found {len(results)} matching schemes:\n")
    for r in results:
        print(f"- {r['name']}")