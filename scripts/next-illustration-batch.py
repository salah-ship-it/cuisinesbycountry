#!/usr/bin/env python3
"""List the next recipes that still need illustrations.

Order: recipes linked from blog posts first (in the order the posts link them),
then every other recipe, sorted by cuisine, category and slug.
A recipe counts as done when its JSON has an "images" field.

Usage: python3 scripts/next-illustration-batch.py [count]   (default 10)
Prints JSON: [{"path", "slug", "cuisine", "name", "description", "ingredients"}]
"""
import glob, json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
count = int(sys.argv[1]) if len(sys.argv) > 1 else 10

recipes = {}
for f in sorted(glob.glob(os.path.join(ROOT, "data/recipes/*/*/*.json"))):
    rel = os.path.relpath(f, ROOT)
    _, _, cuisine, category, fname = rel.split(os.sep)
    recipes[f"/cuisine/{cuisine}/{category}/{fname[:-5]}"] = rel

order = []
for f in sorted(glob.glob(os.path.join(ROOT, "data/blog/*.json"))):
    post = json.load(open(f))
    for r in post.get("relatedRecipes") or []:
        h = r.get("href", "")
        if h in recipes and h not in order:
            order.append(h)
order += [h for h in sorted(recipes) if h not in order]

out = []
for h in order:
    rel = recipes[h]
    r = json.load(open(os.path.join(ROOT, rel)))
    if r.get("images"):
        continue
    out.append({
        "path": rel,
        "slug": r.get("slug") or h.rsplit("/", 1)[1],
        "cuisine": h.split("/")[2],
        "name": r.get("name"),
        "description": r.get("description"),
        "ingredients": r.get("ingredients"),
    })
    if len(out) >= count:
        break

done = sum(1 for rel in recipes.values() if json.load(open(os.path.join(ROOT, rel))).get("images"))
print(json.dumps({"done": done, "total": len(recipes), "next": out}, ensure_ascii=False, indent=2))
