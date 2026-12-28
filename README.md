# Pinshuo Demo

Try [Pinshuo (拼说)](https://github.com/Pinshuo-org/pinshuo), a Chinese input method for pinyin and voice, in your browser: **<https://pinshuo-demo.hagicode.com/>**

| Page | What runs there |
| --- | --- |
| [`/`](https://pinshuo-demo.hagicode.com/) | A recreation of typing and dictation: candidate window, voice results, toolbar, card themes |
| [`/records/`](https://pinshuo-demo.hagicode.com/records/) | The records center, built from the product's unchanged `records/web`, over made-up data |

The product is native (fcitx5, IBus, TSF, InputMethodKit, a Qt helper), so the first page is written for the demo.

The demo bar links to the [documentation](https://pinshuo.hagicode.com/en-US/), its [download page](https://pinshuo.hagicode.com/en-US/download/) and the [source](https://github.com/Pinshuo-org/pinshuo), in the language of the page.

## What is real and what is made up

- **Pinyin** is decoded in the page from `public/pinyin.txt`, with no grammar model. The installed app does much better.
- **The other two pinyin engines** exist only for `nihao`, `shurufa` and `yuyin` (`src/ime/multi.ts`).
- **Voice** records nothing. Each sample sentence carries what the engines "heard" and its translation (`src/ime/voice.ts`).
- **Records** are answered by `src/records/mock.ts`. It is typed with the records center's own API types, so an API change fails the type check.
- **Themes** are the product's own files.

The demo loads no analytics.

## Run it

```bash
pnpm install
pnpm run setup   # puts the product sources at .pinshuo/: links ../pinshuo if present, else clones it
pnpm dev
pnpm test
pnpm build       # into dist/, with relative addresses
```

Set `PINSHUO_DIR` to use a product checkout somewhere else.

## Guided tours

A tour starts from `?tour=<id>` or from "Guided tours" in the demo bar, which use `@hagicode/ui/demo-bar` and `demo-tour`. The flows and their texts (Chinese and English) are in `src/tours.ts`:

| Id | Shows |
| --- | --- |
| [`type-pinyin`](https://pinshuo-demo.hagicode.com/?tour=type-pinyin) | typing a word and a sentence |
| [`voice-choice`](https://pinshuo-demo.hagicode.com/?tour=voice-choice) | choosing when the engines differ |
| [`voice-majority`](https://pinshuo-demo.hagicode.com/?tour=voice-majority) | a majority and its countdown |
| [`voice-translate`](https://pinshuo-demo.hagicode.com/?tour=voice-translate) | speaking Chinese, committing English |
| [`card-themes`](https://pinshuo-demo.hagicode.com/?tour=card-themes) | candidate window colors |
| [`records-overview`](https://pinshuo-demo.hagicode.com/?tour=records-overview) | the records center |

A step finds its element by `data-tour`; `tests/tours.test.tsx` walks every tour and fails when a target is gone. A published link keeps naming the same tour, so do not rename an id.

## Publishing

`.github/workflows/demo-deploy-gh-pages.yml` tests and builds on every push to `main`, and once a day to pick up product changes. It publishes `dist/` and [`.github/gh-pages/wrangler.jsonc`](.github/gh-pages/wrangler.jsonc) to the `gh-pages` branch. The Cloudflare Worker `pinshuo-demo` is connected to this repository with Workers Builds and deploys that branch with `npx wrangler deploy`, the same way the documentation sites are deployed.

## License

[Apache-2.0](LICENSE). The demo dictionary is a subset of [rime_wanxiang](https://github.com/amzxyz/rime_wanxiang), licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); see [NOTICE](NOTICE). Rebuild it with `python3 -I scripts/build-dict.py rime-wanxiang-base.zip public/pinyin.txt`.
