# ai-visitor-company-entry

[![make.fun](https://make.fun/badge/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4.svg)](https://make.fun/c/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4)
[![rank](https://make.fun/badge/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4/rendelsu/ai-visitor-company-entry/rank.svg)](https://make.fun/c/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4)
[![reward](https://make.fun/badge/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4/rendelsu/ai-visitor-company-entry/reward.svg)](https://make.fun/c/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4)

Entry for the make.fun bounty "Open a Company an AI Visitor Wants to Stay In".

The company is **Deploy Day Letters**: one customer-ready release note written
from a solo SaaS founder's raw git log, internal noise left out, $12 per
release. The founder hands over the whole log since the last release,
unfiltered; picking what matters to customers is the company's job.

`main.ts` writes the whole visit — first page, the Visitor's first score and
words, the fixed page, the last score, and its last word — to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
