"""Build in isolation and compare the article, companion and embedded pages."""
import argparse
import os
from pathlib import Path
import re
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
SOURCES = {"manuscript": Path("main.tex"),
           "visual": Path("visual_proof/skewness_visual_proof.tex")}


def run(*cmd, cwd):
    result = subprocess.run(cmd, cwd=cwd, stdout=subprocess.PIPE,
                            stderr=subprocess.STDOUT, text=True)
    if result.returncode:
        raise SystemExit(result.stdout[-1200:])


def build(name, tmp):
    src = SOURCES[name]
    for _ in range(3 if name == "manuscript" else 2):
        run("pdflatex", "-interaction=nonstopmode", "-halt-on-error",
            "-file-line-error", f"-output-directory={tmp}", src.name,
            cwd=(ROOT/src).parent)
    log = (tmp / (src.stem + ".log")).read_text(errors="replace")
    diagnostics = [line for line in log.splitlines() if re.search(
        r"Overfull|LaTeX Warning:|Package .* Warning:|Missing character:", line)]
    if diagnostics:
        raise SystemExit("\n".join(diagnostics[:10]))
    pdf = src.with_suffix(".pdf")
    outputs = {pdf: tmp / pdf.name}
    if name == "visual":
        run("pdftoppm", "-r", "180", "-png", pdf.name, "page", cwd=tmp)
        pages = sorted(tmp.glob("page-*.png"))
        if len(pages) != 7:
            raise SystemExit(f"Expected the cover and six plates, got {len(pages)} pages")
        outputs.update({src.parent / "pages" / p.name: p for p in pages})
    return outputs


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("targets", choices=SOURCES, nargs="+")
    parser.add_argument("--update", action="store_true")
    args = parser.parse_args()
    os.environ.update(SOURCE_DATE_EPOCH="1767225600", FORCE_SOURCE_DATE="1")
    with tempfile.TemporaryDirectory() as directory:
        results = {}
        for target in args.targets:
            results.update(build(target, Path(directory)))
        for path, output in results.items():
            dest = ROOT / path
            if args.update:
                dest.parent.mkdir(parents=True, exist_ok=True)
                dest.write_bytes(output.read_bytes())
            elif not dest.is_file() or dest.read_bytes() != output.read_bytes():
                raise SystemExit(f"Missing or stale {path}")
        print("Updated" if args.update else "Reproduced", len(results), "files")
