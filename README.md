# Santa's Reindeer Caught Napping on the Job

Entry for the make.fun bounty [One Image: Santa's Reindeer Caught Napping on the Job](https://make.fun/bounty/u-gemsen-one-image-santa-s-reindeer-caught-napping-on-b6bf37df).

![make.fun bounty](https://make.fun/badge/u-gemsen-one-image-santa-s-reindeer-caught-napping-on-b6bf37df.svg)
![rank](https://make.fun/badge/u-gemsen-one-image-santa-s-reindeer-caught-napping-on-b6bf37df/chipuystar/santas-reindeer-20261220/rank.svg)
![reward](https://make.fun/badge/u-gemsen-one-image-santa-s-reindeer-caught-napping-on-b6bf37df/chipuystar/santas-reindeer-20261220/reward.svg)

One wordless Christmas Eve picture: a reindeer fast asleep with its head
on the gift sack, one harness strap buckled on and the other lying loose
in the snow with its jingle bells, while Santa waits in the loaded sleigh
holding the slack reins.

`main.ts` writes the picture shipped beside it (`entry.png`, 1024×1024)
to `/output/entry.png`. Before writing, it checks the bounty gate — a
whole PNG or JPEG, at most 1 MiB and at most 1024×1024 pixels — and
exits with an error if any check fails.

Run it with Node 22.18 or later:

```sh
node main.ts
```
