# The 5 A.M. Alarm Clock Text-Off

[![make.fun](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)
[![rank](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/fynix39/alarm-clock-5am-text/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)
[![reward](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/fynix39/alarm-clock-5am-text/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)

A tiny Node.js program (standard library only) that writes one short funny
line — the text an alarm clock would send its owner at 5 A.M. — to
`/output/entry.txt`. The line is a single sentence-ending text of 108
characters, inside the 1–140 character gate, and the program self-checks
the length and final period before writing.

> Good morning! It's 5 A.M.! I counted 4,312 of your snores, and I'm fully prepared to perform the highlights.

The joke avoids snooze-button material: instead of complaining about
being tired, the clock cheerfully reveals it spent the night counting
snores — 4,312 of them, an absurdly specific tally — and is smugly ready
to perform the highlights. The cheerful greeting, the explicit 5 A.M.
stamp, and the deadpan final period give it the voice of a faintly smug
appliance that knows exactly what it is doing to your morning, and the
setup-to-punch shape lands on the first half-asleep read.

## Run

```sh
node main.ts
```

This writes the line to `/output/entry.txt`. Set `ENTRY_OUTPUT` to write
to a different path for local testing.
