import os
from groq import Groq

client = Groq(api_key=os.environ.get("GROQ_API_KEY"))

def explain_scheme(scheme, user_question):
    """
    Takes a single scheme dict and a user's question, and asks the LLM
    to answer using ONLY the scheme's actual data (avoids hallucinating
    wrong benefit amounts or eligibility rules).
    """
    scheme_context = f"""
Scheme Name: {scheme['name']}
Category: {scheme.get('category', 'N/A')}
Benefit: {scheme.get('benefit', 'N/A')}
Documents Required: {', '.join(scheme.get('documents_required', []))}
Eligibility Notes: min_age={scheme.get('min_age')}, max_age={scheme.get('max_age')},
occupation={scheme.get('occupation')}, gender={scheme.get('gender', 'any')},
max_income={scheme.get('max_income', 'no limit')}
Data Verified: {scheme.get('verified', False)}
"""

    system_prompt = """You are a helpful assistant explaining Nepali government
schemes to citizens. Only use the information provided about the scheme below.
Do not invent benefit amounts, dates, or eligibility rules not stated here.
If the data is marked as not verified, mention that the user should confirm
details at the official portal. Keep answers short, clear, and in plain language."""

    response = client.chat.completions.create(
        model="openai/gpt-oss-20b",
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": f"{scheme_context}\n\nUser question: {user_question}"}
        ],
        temperature=0.3,
        max_tokens=300
    )

    return response.choices[0].message.content


if __name__ == "__main__":
    test_scheme = {
        "name": "Dalit Bidhyarthi Chatrabritti (Dalit Student Scholarship)",
        "category": "Education",
        "min_age": 5,
        "max_age": 25,
        "occupation": ["student"],
        "benefit": "Tuition support + stationery allowance (amount varies by level)",
        "documents_required": ["Caste certificate", "School enrollment certificate", "Citizenship of parent/guardian"],
        "verified": False
    }

    answer = explain_scheme(test_scheme, "What documents do I need for this?")
    print(answer)