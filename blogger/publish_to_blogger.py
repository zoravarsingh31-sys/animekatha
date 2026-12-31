#!/usr/bin/env python3
"""
AnimeKatha -> Blogger.com API v3 Auto-Publisher (Zero Dependencies)

Automatically syncs any new posts from blogger/animekatha-import.xml
to your live Blogger.com blog, skipping already-published titles so
duplicates are never created.

Required environment variables (store as GitHub Actions Secrets):
  - BLOGGER_BLOG_ID        (numeric ID from Blogger URL /blog/posts/<ID>)
  - BLOGGER_CLIENT_ID      (Google Cloud OAuth2 Client ID)
  - BLOGGER_CLIENT_SECRET  (Google Cloud OAuth2 Client Secret)
  - BLOGGER_REFRESH_TOKEN  (OAuth2 Refresh Token with scope https://www.googleapis.com/auth/blogger)
"""

import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET

IMPORT_XML = os.environ.get("IMPORT_XML", "blogger/animekatha-import.xml")
BLOG_ID = os.environ.get("BLOGGER_BLOG_ID", "").strip()
CLIENT_ID = os.environ.get("BLOGGER_CLIENT_ID", "").strip()
CLIENT_SECRET = os.environ.get("BLOGGER_CLIENT_SECRET", "").strip()
REFRESH_TOKEN = os.environ.get("BLOGGER_REFRESH_TOKEN", "").strip()

ATOM_NS = {"a": "http://www.w3.org/2005/Atom"}


def get_access_token() -> str:
    data = urllib.parse.urlencode(
        {
            "client_id": CLIENT_ID,
            "client_secret": CLIENT_SECRET,
            "refresh_token": REFRESH_TOKEN,
            "grant_type": "refresh_token",
        }
    ).encode("utf-8")
    req = urllib.request.Request(
        "https://oauth2.googleapis.com/token", data=data, method="POST"
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
    return payload["access_token"]


def api_request(url: str, token: str, method: str = "GET", body=None):
    headers = {"Authorization": f"Bearer {token}"}
    data = None
    if body is not None:
        data = json.dumps(body).encode("utf-8")
        headers["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    with urllib.request.urlopen(req, timeout=25) as resp:
        return json.loads(resp.read().decode("utf-8"))


def fetch_existing_titles(token: str) -> set[str]:
    titles: set[str] = set()
    page_token = None
    while True:
        params = {"maxResults": "50", "fields": "items(title),nextPageToken"}
        if page_token:
            params["pageToken"] = page_token
        qs = urllib.parse.urlencode(params)
        url = f"https://www.googleapis.com/blogger/v3/blogs/{BLOG_ID}/posts?{qs}"
        resp = api_request(url, token)
        for item in resp.get("items", []):
            if item.get("title"):
                titles.add(item["title"].strip().lower())
        page_token = resp.get("nextPageToken")
        if not page_token:
            break
    return titles


def load_posts_from_xml(xml_path: str) -> list[dict]:
    root = ET.parse(xml_path).getroot()
    posts = []
    for entry in root.findall("a:entry", ATOM_NS):
        is_post = False
        labels = []
        for cat in entry.findall("a:category", ATOM_NS):
            term = cat.attrib.get("term", "")
            scheme = cat.attrib.get("scheme", "")
            if scheme.endswith("#kind") and term.endswith("#post"):
                is_post = True
            elif "blogger.com/atom/ns#" in scheme and term:
                labels.append(term)
        if not is_post:
            continue
        title = (entry.findtext("a:title", default="", namespaces=ATOM_NS) or "").strip()
        content = entry.findtext("a:content", default="", namespaces=ATOM_NS) or ""
        if title and content:
            posts.append({"title": title, "content": content, "labels": labels})
    return posts


def main() -> int:
    if not all([BLOG_ID, CLIENT_ID, CLIENT_SECRET, REFRESH_TOKEN]):
        print("INFO: Blogger API secrets not configured yet; skipping auto-publish.")
        return 0

    if not os.path.isfile(IMPORT_XML):
        print(f"ERROR: Import file not found: {IMPORT_XML}", file=sys.stderr)
        return 1

    try:
        token = get_access_token()
        existing = fetch_existing_titles(token)
        posts = load_posts_from_xml(IMPORT_XML)
    except urllib.error.HTTPError as exc:
        print(f"ERROR: Blogger API HTTP {exc.code}: {exc.read().decode('utf-8', 'ignore')}", file=sys.stderr)
        return 1

    published = 0
    skipped = 0
    for post in posts:
        if post["title"].lower() in existing:
            skipped += 1
            print(f"SKIP (already live): {post['title']}")
            continue
        url = f"https://www.googleapis.com/blogger/v3/blogs/{BLOG_ID}/posts/"
        payload = {
            "kind": "blogger#post",
            "blog": {"id": BLOG_ID},
            "title": post["title"],
            "content": post["content"],
            "labels": post["labels"],
        }
        try:
            res = api_request(url, token, method="POST", body=payload)
            published += 1
            print(f"PUBLISHED: {post['title']} -> {res.get('url', '(no url)')}")
        except urllib.error.HTTPError as exc:
            print(f"ERROR publishing '{post['title']}': HTTP {exc.code} {exc.read().decode('utf-8', 'ignore')}", file=sys.stderr)
            return 1

    print(f"DONE: published={published}, skipped={skipped}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
