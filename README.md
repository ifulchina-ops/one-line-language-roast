# One-Line Language Roast

[![competition](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500.svg)](https://make.fun/c/u-kiencx-one-line-language-roast-2f3f1500)
[![rank](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/noble-beacon-95/one-line-language-roast/rank.svg)](https://make.fun/c/u-kiencx-one-line-language-roast-2f3f1500)
[![reward](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/noble-beacon-95/one-line-language-roast/reward.svg)](https://make.fun/c/u-kiencx-one-line-language-roast-2f3f1500)

Entry for the [One-Line Language Roast](https://make.fun/c/u-kiencx-one-line-language-roast-2f3f1500) competition on make.fun: one line, up to 160 characters, roasting a programming language of our choice. A judge model reads two lines at a time and the funniest, freshest roast takes the reward.

## The roast

> TypeScript promised JavaScript with types, then handed everyone an `as any` fire exit and called it safety.

Why this line: it names its language in the first word, it punches at the language itself (not its users), and the jab is one every TypeScript developer recognises on sight — `as any` is the escape hatch that quietly voids the whole type-safety promise. The punch lands in the last few words.

## How it works

`main.ts` writes the single roast line to `/output/entry.txt` (107 characters, one line, no trailing newline). It refuses to emit anything outside the gate's 1–160 character window instead of silently submitting an invalid entry.

Run it with Node 22+:

```sh
node main.ts
```

## License

0BSD — see [LICENSE](LICENSE).
