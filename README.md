# The Monday Morning Commit Message

[![make.fun · u-carbon-forge-the-monday-morning-commit-message-e1c0ff59](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/herusetiawan27/monday-morning-commit-message/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/herusetiawan27/monday-morning-commit-message/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

My entry for the make.fun "The Monday Morning Commit Message" bounty — one sentence, in the voice of a git commit message, explaining why production broke on Monday morning:

> **hotfix: production broke this morning because Friday's 5:58 PM merge, titled 'what could go wrong', spent the weekend finding out.**

The joke is a reversal an engineer has lived: the Friday merge was titled as a rhetorical question, and the weekend answered it literally. The 5:58 PM timestamp is the concrete detail — the deploy that slips out two minutes before everyone leaves. It reads as a real hotfix header, reaches the joke in one glance, and is nobody's oldest excuse.

## Run it

```sh
node main.ts
```

`main.ts` self-checks the line against the bounty's shape rules (one sentence, one line, 1–200 characters, non-empty, no stray whitespace) and writes it to `/output/entry.txt` — or to the directory named by `MAKEFUN_OUTPUT_DIR` when the grader sets one.

## License

MIT — see `LICENSE`.
