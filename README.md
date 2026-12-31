# moment-web

音楽サークル moment の公式サイト。main に入ると、GitHub Pages に自動で公開されます。

公開先: https://moment-sound.com/

## 内容を変える

文章やリンクは `src/data/` にまとまっています。

| 変えたいもの | ファイル |
|---|---|
| 作品、曲、BOOTH の URL | `src/data/releases.ts` |
| サークルの紹介文（Bio ページ） | `src/data/site.ts` の `about` |
| メンバーの紹介文と SNS | `src/data/artists.ts` |
| 作品ごとの写真と並び順 | `src/data/photos.ts`（画像は `src/assets/photos/`） |
| Googleフォームの URL、サイトの説明、一番下のバナー | `src/data/site.ts` |

- BOOTH の URL（`boothUrl`）を入れるとカートのアイコンが、Googleフォームの URL（`contactFormUrl`）を入れるとメールのアイコンが出ます。空の間は何も出ません。
- トップの背景の動画は `src/assets/top/` にあります。PC など横長の画面では `wide.mp4`（1920×1080）、縦長のスマホでは `tall.mp4`（1080×2046）が流れます。どちらも音なしです。差し替えるときは、最初のコマを同じ名前の `.jpg` に書き出し、2周目からの始まりの秒数を `src/components/Stage.astro` の `data-from` に入れます。
- 新しい作品の写真は `photos.ts` の `albums` の先頭に足します。写真ページに作品名のタブが増えます。1枚目は縦長の写真にします。
- 新しい作品は `releases.ts` の先頭に足します。トップページには先頭の作品が出て、作品ページは自動でできます。
- 画面の文字は英語とロゴが基本です。日本語はサークルの紹介文（`site.ts` の `about`）とメンバーの紹介文（`artists.ts` の `bio`。Bio ページと個人ページに出ます。トップの短い版は `short` で、改行してよい所で区切ります）だけにしています。
- `bio` には確かめられる事実だけを書き、出典をコメントに残します。
- 個人ページの SoundCloud は、本人が曲を上げると自動で新しくなります。
- 個人ページの YouTube は、`artists.ts` の `video` に入れた動画（チャンネルのトップの固定動画）が出ます。本人が固定動画を替えたら、ここも直します。`video` が無い人は、`channel` の最新の動画が自動で出ます。
- `links` に Instagram がある人は、個人ページに最新6件の写真が自動で出ます（公式のプロフィール埋め込み。公開アカウントのみ）。
- SNS のロゴは `src/lib/icons.ts` にあります。
- 書体は Helvetica Neue です。入っていない端末では、同梱の TeX Gyre Heros（Helvetica 系）で表示します。日本語は Noto Sans JP で、`artists.ts`、`releases.ts`、`site.ts` で使っている文字だけをビルドのたびに自動で切り出します（`src/lib/jpfont.ts`）。
- `artists.ts` の `mono` を付けた人の個人ページは、名前と曲名だけがターミナル風の書体（JetBrains Mono）になります。
- 人の顔や車のナンバーが読める写真は、ぼかしてから入れてください。

## 手元で動かす

```bash
npm install
npm run dev
```

公開前の点検（リンク切れ、タイトルや説明の欠け、構造化データなど）:

```bash
npm run build && npm run check
```

ロゴやトップの写真を変えたら、`node scripts/make-images.mjs` で共有カードの画像を作り直します。

## ドメイン

`moment-sound.com` を GitHub Pages に向けています。DNS の値:

| 種類 | 名前 | 値 |
|---|---|---|
| A | @ | 185.199.108.153 / 185.199.109.153 / 185.199.110.153 / 185.199.111.153 |
| CNAME | www | syappon.github.io |

GitHub 側は Settings → Pages の Custom domain に `moment-sound.com` を入れ、Enforce HTTPS をオンにします。以前の `syappon.github.io/moment-web/` へのアクセスは、GitHub が転送します。

`public/google….html` は、Search Console で検索のデータを読むための確認ファイルです。消すとデータを読めなくなります。

ドメインを変えるときは、`astro.config.mjs` の `site`、syappon-web の WORKS ページの埋め込み先（`works.php`、`en/works.php`、`nginx/default.conf` の `frame-src`）、Search Console の登録も変えます。

## 埋め込み用の小画面

`/embed/` は、ほかのサイトに iframe で置くためのページです。高さは自由に決められます（360px 以上がおすすめ）。
