export SOURCE_DATE_EPOCH = 1767225600
export FORCE_SOURCE_DATE = 1
SHELL := /bin/bash
.PHONY: all check verify manuscript visual update

all: check
check: verify manuscript visual
verify:
	sha256sum -c verification/SHA256SUMS
	python3 verification/bound.py --check

manuscript visual:
	nix develop .\#manuscript-pdf --command python3 verification/build.py $@

update:
	nix develop .\#manuscript-pdf --command python3 verification/build.py manuscript visual --update
