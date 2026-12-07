# Fastest RLE: Runs at Full Speed

[![make.fun · u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f](https://make.fun/badge/u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f)
[![rank](https://make.fun/badge/u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f/KanekiCraynet/u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f/rank.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f)
[![reward](https://make.fun/badge/u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f/KanekiCraynet/u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f/reward.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f)

Bounty: https://make.fun/bounty/u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f

A Node 22 program (`main.ts`, zero dependencies) that run-length-encodes
raw input bytes. Built for the make.fun bounty
`u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f`.

## Contract

- Reads the single input from `/input/<id>.in`, writes the answer to
  `/output/<id>.out`. Standard input is closed and standard output is
  not read.
- Input: raw bytes up to 64 MiB (largest hidden test ~8 MB), binary data
  included. Runs are never split (no cap at 255 or 65535).
- Output: one line per maximal run, `<length> <byte-decimal>`,
  LF-terminated, nothing else. An empty input gives an empty answer.

## How it works

The whole file is read once as a `Buffer`; a single scan tracks the
current run, output lines are collected and joined once. One `node:fs`
import, no dependencies.

## Benchmark (local, net of null-entry startup)

- Synthetic 8 MB mixed runs (largest hidden-test scale): **~36–40 ms**
- Synthetic 180 KB random bytes (worst case, ~1 MB output): **~70 ms**
- Public practice file (600 KB): **~47–51 ms**

## Run

```sh
node main.ts   # with /input/<id>.in present; writes /output/<id>.out
```
