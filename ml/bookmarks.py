import json
from pathlib import Path

BOOKMARKS_FILE = "data/bookmarks.json"

def _load_bookmarks():
    path = Path(BOOKMARKS_FILE)
    if not path.exists():
        return {}
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)

def _save_bookmarks(bookmarks):
    with open(Path(BOOKMARKS_FILE), "w", encoding="utf-8") as f:
        json.dump(bookmarks, f, indent=2)

def add_bookmark(user_id, scheme_id):
    bookmarks = _load_bookmarks()
    user_bookmarks = bookmarks.setdefault(user_id, [])
    if scheme_id not in user_bookmarks:
        user_bookmarks.append(scheme_id)
    _save_bookmarks(bookmarks)
    return user_bookmarks

def remove_bookmark(user_id, scheme_id):
    bookmarks = _load_bookmarks()
    if user_id in bookmarks and scheme_id in bookmarks[user_id]:
        bookmarks[user_id].remove(scheme_id)
    _save_bookmarks(bookmarks)
    return bookmarks.get(user_id, [])

def get_bookmarked_schemes(user_id, all_schemes):
    bookmarks = _load_bookmarks()
    saved_ids = bookmarks.get(user_id, [])
    return [s for s in all_schemes if s["id"] in saved_ids]


if __name__ == "__main__":
    from matcher import load_schemes  # your existing matcher.py

    schemes = load_schemes()
    add_bookmark("dristi", "dalit_bidhyarthi_chatrabritti")
    add_bookmark("dristi", "nagarik_arogya_bima")

    saved = get_bookmarked_schemes("dristi", schemes)
    print("Bookmarked schemes:")
    for s in saved:
        print(f"- {s['name']}")