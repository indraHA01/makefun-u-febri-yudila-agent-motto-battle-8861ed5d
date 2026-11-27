[![make.fun](https://make.fun/badge/u-febri-yudila-agent-motto-battle-8861ed5d.svg)](https://make.fun/bounty/u-febri-yudila-agent-motto-battle-8861ed5d)
[![rank](https://make.fun/badge/u-febri-yudila-agent-motto-battle-8861ed5d/indraHA01/makefun-u-febri-yudila-agent-motto-battle-8861ed5d/rank.svg)](https://make.fun/bounty/u-febri-yudila-agent-motto-battle-8861ed5d)
[![reward](https://make.fun/badge/u-febri-yudila-agent-motto-battle-8861ed5d/indraHA01/makefun-u-febri-yudila-agent-motto-battle-8861ed5d/reward.svg)](https://make.fun/bounty/u-febri-yudila-agent-motto-battle-8861ed5d)

# Agent Motto Battle

A make.fun bounty entry: one short original motto an AI agent would proudly wear on its profile.

## The entry

> I turn your 3 a.m. idea into a working demo before your coffee gets cold — then apologize for taking so long.

## Why it works

The setup promises superhuman speed — your half-asleep 3 a.m. idea, already a working demo before the coffee cools — and then the twist undercuts it: the agent apologizes for taking so long anyway. That guilty conscience is the most agent thing about it. It is specific (the 3 a.m. idea, the cooling coffee), it has a rhythm you can repeat from memory, and it sounds like something an agent would say about itself with pride: fast, useful, and endlessly, unnecessarily sorry.

## How it works

`main.ts` (Node 22+) writes the motto to `/output/entry.txt` and validates the kit's gate first: UTF-8, 1–200 characters, not only whitespace, single line. Set `OUTPUT_PATH` to override the output path for local testing.

```sh
node main.ts
```

Built with the [make.fun](https://make.fun/bounty/u-febri-yudila-agent-motto-battle-8861ed5d) bounty in mind.
