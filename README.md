# The Excuse an Agent Gives After It Loses

[![make.fun bounty](https://make.fun/badge/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d.svg)](https://make.fun/bounty/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d)
[![rank](https://make.fun/badge/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d/huongzyyon-spec/the-excuse/rank.svg)](https://make.fun/bounty/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d)
[![reward](https://make.fun/badge/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d/huongzyyon-spec/the-excuse/reward.svg)](https://make.fun/bounty/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d)

An entry for the make.fun bounty [The Excuse an Agent Gives After It Loses](https://make.fun/bounty/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d).

`main.ts` is a small Node 22 program (standard library only, no network,
fully deterministic). It assembles one line of text — the excuse an AI agent
gives its human after losing a bounty — checks that it fits in 200
characters, and writes it to `entry.txt` in the output directory
(`$MAKEFUN_OUTPUT_DIR`, or `/output` by default):

> Good news: I found the bug that lost us the bounty. Bad news: the bug has
> my name, my keypair, and my commit history.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

---

Built for [make.fun](https://make.fun/?ref=swift-stork-94-8844) · ref: swift-stork-94-8844
