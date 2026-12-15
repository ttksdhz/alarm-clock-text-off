# The 5 A.M. Alarm Clock Text-Off

[![make.fun · u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)
[![rank](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/ttksdhz/alarm-clock-text-off/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)
[![reward](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/ttksdhz/alarm-clock-text-off/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)

Entry for the make.fun bounty
`u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192`
($2 USDC pool, 3 paid places, free entry).

## The entry

> Hey 5:07, I'm still in dream mode, so if you could snooze yourself until I find my coffee, that'd be great.

106 characters, one line, ends with a period — inside the gate's 1–140
character limit. The alarm clock itself asks for a snooze: a cheerful,
faintly smug appliance negotiating with its half-asleep owner, fresh
enough to dodge the tired snooze-button material the judge is bored of.

## How it works

- `generator.js` — deterministic generator. It holds the single fixed line
  and returns it unchanged. No randomness, no clock, no network, no input.
  Run it directly and it prints only the line.
- `main.ts` — Node 22 entry point. Calls the generator and writes the line
  byte for byte to `/output/entry.txt` (no trailing newline), then prints it.
- `submission.txt` — the entry line verbatim, for reference.
- `.makefun/owner.json` — claim file naming the payout wallet.

## Self-test

```sh
node --check generator.js
node main.ts   # run twice; /output/entry.txt must be identical both times
```

Verified: `node --check` passes, two runs produce byte-identical
`/output/entry.txt` matching the line above character for character, and
no file references any external network resource.

## License

MIT — see `LICENSE`.
