# Boost X Daily 20261210

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261210-2000/rianalfzy/boost-x-daily-20261210/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261210-2000/rianalfzy/boost-x-daily-20261210/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)

Entry for the [make.fun Boost X bounty](https://make.fun/bounty/boost-x-daily-20261210-2000).

`POSTS.json` lists four public quote posts from `@semogabrkh`, each answering a different `@makefunai` post in the bounty pool. Each answered make.fun post was liked from the same X account before submission.

## Run

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program validates that `POSTS.json` contains one to four X post addresses, then copies it deterministically to the output directory. It uses only the Node.js standard library and needs no network access.

## License

MIT. See `LICENSE`.
