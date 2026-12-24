# Why some of these reviews are stand-ins

On 23 Dec 2026 Antigravity refused every Gemini call (`RESOURCE_EXHAUSTED (code 429): Individual
quota reached ... Resets in 111h`, see receipts.json): six batch-2 builders had run reviews at once.
GPT via Codex ran as usual (technical-gpt.md). For the three missing reads the builder used fresh
Claude subagents with no context from the build, given exactly the tool's prompts and files:

- technical-standin.md: Claude Sonnet, given packet/BRIEF.md and the four screenshots (the brief
  model-review.py wrote for Gemini).
- naive-teen.md, naive-nursing.md: Claude Haiku, given the tool's two-stage naive prompts and
  personas, told to open naive-first-screen/first-screen.png alone before anything else.

They are outside the build's context, but they are not Gemini. Rerun `model-review.py init v1
--only technical` and `--only naive` when the quota resets, for the reviewers Angie chose.
