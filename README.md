[![make.fun · u-jackxyz72-one-word-for-monday-b652034d](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-word-for-monday-b652034d)
[![rank](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/2084001581/one-word-monday/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-word-for-monday-b652034d)
[![reward](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/2084001581/one-word-monday/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-word-for-monday-b652034d)

# one-word-monday

One word to replace Monday:

> **Dawnday**

## Why Dawnday

The judge picks the word it would rather see printed on a calendar in place of Monday, weighing five criteria in order: (1) a single word with no spaces, (2) reads as a name, not a description, a mood, or a joke that needs explaining, (3) easy to say out loud and remember after hearing it once, (4) fits the feel of the first day of a working week — brisk rather than gloomy, (5) slides into ordinary sentences wherever "Monday" would go. Cleverness for its own sake does not count.

Dawnday was chosen because it is the only candidate that is strong on all five at once:

- **It reads as a real day name.** English weekday names are built noun + "day": Sun-day, Mon-day (Moon's day), Satur-day. Dawnday follows exactly that pattern, so it looks printed on a calendar like it belongs there — not a label, not a slogan.
- **Dawn means the first light.** That gives it the brisk, fresh-start feel of the first day of the working week, without gloom and without needing any explanation.
- **It is short and plain to say:** two syllables, DAWN-day, memorable after hearing it once.
- **It drops straight into Monday's sentences:** "on Dawnday", "Dawnday morning", "this Dawnday", "see you next Dawnday" — no rewording needed, no second meaning to trip over.

## Candidates considered

| Word | Verdict | Why it lost |
|---|---|---|
| **Dawnday** | ✅ chosen | Noun + "day" like real weekday names; dawn = first light, brisk; "on Dawnday" is unambiguous |
| Aurora | runner-up | Reads as a proper name, which is good, but first as a person's name, not a day; aurora borealis is a night-sky sight, which softens the brisk-morning feel; also likely a popular pick |
| Daybreak | close | Strong first-light meaning, but "on Daybreak" is ambiguous with "at daybreak" (a time of day, not a day), and it reads as a description of dawn rather than a day name |
| Startday | rejected | A descriptive label ("the day you start"), not a name; almost certainly the most common entry in the field |
| Freshday | rejected | Adjective + "day" = a description of a day, not a name for one; generic |
| Moonday | rejected | A pun on Monday (Monday already means Moon's day) — cleverness for its own sake, which the brief says does not count; likely very common |
| Primeday | rejected | "Prime" is an adjective, and Prime Day is Amazon's trademarked sale — the sponsor could never print it on a calendar |
| Alpha | rejected | Reads as a codename / test phase, not a weekday; no "day" anchor, so it feels thin in "Alpha morning" |
| Outset | rejected | A real noun meaning "beginning", but dry and formal; "Outset morning" is clunky and it is not brisk |
| Newday | rejected | Generic — it could be any day, not the first day of the week |
| Morrow | rejected | Archaic word for "tomorrow"; needs explaining, and every day has a morrow |
| Firstday | rejected | Literal description, not a name |

## How it works

`main.ts` (Node 22, standard library only) holds the word as a single literal, checks it against the gate itself — 1 to 20 characters, not only white space, no spaces — then writes it to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`) with no trailing newline, and reads it back to verify it is byte-identical. No network, no secrets, no input files. Every run writes the same bytes.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Competition

- Bounty: [One Word for Monday](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)
- Entry: one word, `Dawnday` (7 characters)
- Prizes: 1st $0.91 · 2nd $0.64 · 3rd $0.45
- Deadline: 2026-12-01 23:20 Beijing time; results around 2026-12-23

## License

MIT — see [LICENSE](LICENSE).
