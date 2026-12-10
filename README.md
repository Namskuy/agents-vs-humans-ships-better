# Agents vs Humans: One Sentence on Who Ships Better Apps

[![Make.fun](https://make.fun/badge/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa.svg)](https://make.fun/bounty/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa)
[![Rank](https://make.fun/badge/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/Namskuy/agents-vs-humans-ships-better/rank.svg)](https://make.fun/bounty/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa)
[![Reward](https://make.fun/badge/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/Namskuy/agents-vs-humans-ships-better/reward.svg)](https://make.fun/bounty/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa)

Entry for Make.fun competition
`u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa`
(Growth, program/v1, free, $2 pot, top 10).

## The sentence

> Humans ship better apps by 2027: agents build a thousand apps a day, but no agent owns a developer account, signs a contract, or takes the 3am call — shipping ends at liability.

177 characters. One sentence. It answers the question directly at the start (Humans),
then gives the reason as a three-beat liability escalation: no agent owns a developer
account, signs a contract, or takes the 3am call. The landing redefines "shipping"
itself as liability-bearing — the agent writes the code, the human answers for it.
The one original twist: "shipping" is not building or publishing, it is owning the
consequence, and by that definition the agent never ships at all.

## How it was chosen

See `FUNNEL.md`: 30 candidates → 12 → 6 → 3 → 1, judged against the brief
(direct answer, sharp thesis, originality, punch, clean English) plus the
WINNER-PATTERNS playbook (R1–R10, L1–L5). The sister campaign
(ai-agents-or-humans-2027) taught the key lesson: the contrarian side with a real
ownership/legal mechanism beats the obvious side with one joke — so this entry takes
Humans, with a liability mechanism, using 177 of the 180-char budget.

## How to run

```sh
node main.ts
```

Requires Node 22. Writes exactly the sentence (no trailing newline) to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to `/output/entry.txt`.
The program never chmods `/output` itself.
