import json
from pathlib import Path

BOOKMARKS_FILE = "data/bookmarks.json"

def _load_bookmarks():
    path = Path(BOOKMARKS_FILE)
    if not path.exists():
        return []
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)

def _save_bookmarks(bookmarks):
    with open(Path(BOOKMARKS_FILE), "w", encoding="utf-8") as f:
        json.dump(bookmarks, f, indent=2)

def add_bookmark(scheme_id):
    bookmarks = _load_bookmarks()
    if scheme_id not in bookmarks:
        bookmarks.append(scheme_id)
    _save_bookmarks(bookmarks)
    return bookmarks

def remove_bookmark(scheme_id):
    bookmarks = _load_bookmarks()
    if scheme_id in bookmarks:
        bookmarks.remove(scheme_id)
    _save_bookmarks(bookmarks)
    return bookmarks

def get_bookmarked_schemes(all_schemes):
    saved_ids = _load_bookmarks()
    return [s for s in all_schemes if s["id"] in saved_ids]