"""Mirror tracked site files from a clean SophiMotion/rc checkout into workflow/rc."""
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import sys

source = Path(sys.argv[1]).resolve()
dest = Path(__file__).resolve().parents[1] / "rc"
manifest = dest / "deployment-manifest.json"
previous = json.loads(manifest.read_text(encoding="utf8"))
repo = "https://github.com/SophiMotion/rc"
if previous["source"] != repo:
    raise SystemExit("Unexpected deployment source")

def git(*args):
    return subprocess.check_output(["git", "-C", source, *args])

def digest(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()

def target(name):
    path = dest / name
    if path.resolve() != path or not path.resolve().is_relative_to(dest) or ".." in Path(name).parts:
        raise SystemExit(f"Unsafe path {name}")
    return path

revision = git("rev-parse", "HEAD").decode().strip()
files = {}
for entry in git("ls-tree", "-r", "-z", "HEAD").decode().split("\0"):
    if not entry:
        continue
    meta, name = entry.split("\t", 1)
    if name in {"AGENTS.md", "deployment-manifest.json", "CNAME"} or name.startswith(".github/"):
        continue
    if not meta.startswith("100") or (source / name).is_symlink():
        raise SystemExit(f"Unexpected file type {name}")
    path = target(name)
    if name not in previous["files"] and path.exists():
        raise SystemExit(f"Unmanaged file {name}")
    files[name] = digest(source / name)

if not {"index.html", "app.js", "design-lab.html", "assets/Rally_Exterior_Only.zip"} <= files.keys():
    raise SystemExit("Incomplete site")
for name, old in previous["files"].items():
    if digest(target(name)) != old:
        raise SystemExit(f"Local edits in rc/{name}, review before publishing")
for name, new in files.items():
    if previous["files"].get(name) != new:
        path = target(name)
        path.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source / name, path)
        if digest(path) != new:
            raise SystemExit(f"Copy failed for {name}")
for name in previous["files"].keys() - files.keys():
    target(name).unlink()
manifest.write_text(json.dumps(dict(source=repo, commit=revision, files=files), indent=2)+"\n", encoding="utf8", newline="\n")
print(f"Verified {len(files)} site files at {revision}")
