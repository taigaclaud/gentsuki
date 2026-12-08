# GPT向け資料の一覧（原付学科テスト）

このフォルダは、公開中の練習サイト https://taigaclaud.github.io/gentsuki/ を GPT で再現するための資料置き場です。下の「raw URL」はファイルの中身そのものを返すので、GPT にそのまま読ませられます。

- ベースURL：`https://raw.githubusercontent.com/taigaclaud/gentsuki/main/`（データ内の image・files のパスはこの後ろに付ける）
- まず読むもの：SPEC.md（仕様書）と PROMPT.md（GPTに貼る指示文）

## 説明書

| ファイル | 中身 | 大きさ | raw URL |
| --- | --- | --- | --- |
| docs/gpt/SPEC.md | 仕様書（画面・機能・データ形式・採点・確認項目） | 24KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/SPEC.md |
| docs/gpt/PROMPT.md | GPTに貼る短い指示文 | 2KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/PROMPT.md |
| docs/gpt/README.md | この一覧 | - | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/README.md |

## 問題データ：Dモード（免許道場）

| ファイル | 中身 | 大きさ | raw URL |
| --- | --- | --- | --- |
| docs/gpt/data/menkyodojo/meta.json | 採点・表示ルール・出典（meta）と分野名（categories） | 3KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/data/menkyodojo/meta.json |
| docs/gpt/data/menkyodojo/test1.json | テスト1の48問（○×46問＋危険予測2問） | 50KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/data/menkyodojo/test1.json |
| docs/gpt/data/menkyodojo/test2.json | テスト2の48問（○×46問＋危険予測2問） | 47KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/data/menkyodojo/test2.json |
| docs/gpt/data/menkyodojo/test3.json | テスト3の48問（○×46問＋危険予測2問） | 45KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/data/menkyodojo/test3.json |
| docs/gpt/data/menkyodojo/test4.json | テスト4の48問（○×46問＋危険予測2問） | 47KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/data/menkyodojo/test4.json |
| docs/gpt/data/menkyodojo/test5.json | テスト5の48問（○×46問＋危険予測2問） | 46KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/data/menkyodojo/test5.json |
| docs/gpt/data/menkyodojo/learn.json | 「ルールを読む」12テーマ・おぼえる数字・キャラクター（このモードの問題ID入り） | 66KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/data/menkyodojo/learn.json |

## 問題データ：オリジナルモード（根拠の条文つき）

| ファイル | 中身 | 大きさ | raw URL |
| --- | --- | --- | --- |
| docs/gpt/data/original/meta.json | 採点・表示ルール・出典（meta）と分野名（categories） | 4KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/data/original/meta.json |
| docs/gpt/data/original/test1.json | テスト1の48問（○×46問＋危険予測2問） | 51KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/data/original/test1.json |
| docs/gpt/data/original/test2.json | テスト2の48問（○×46問＋危険予測2問） | 49KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/data/original/test2.json |
| docs/gpt/data/original/test3.json | テスト3の48問（○×46問＋危険予測2問） | 48KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/data/original/test3.json |
| docs/gpt/data/original/test4.json | テスト4の48問（○×46問＋危険予測2問） | 49KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/data/original/test4.json |
| docs/gpt/data/original/test5.json | テスト5の48問（○×46問＋危険予測2問） | 50KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/data/original/test5.json |
| docs/gpt/data/original/learn.json | 「ルールを読む」12テーマ・おぼえる数字・キャラクター（このモードの問題ID入り） | 67KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/data/original/learn.json |

## 今のサイトのソース（そのまま使える）

| ファイル | 中身 | 大きさ | raw URL |
| --- | --- | --- | --- |
| index.html | 画面と動き。SETS にモードごとの設定 | 46KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/index.html |
| learn.js | 「ルールを読む」の教材・動く絵（FIGS）・キャラクター絵 | 112KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/learn.js |
| tests.json | サイトが読むDモードの問題データ | 190KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/tests.json |
| tests-original.json | サイトが読むオリジナルの問題データ | 200KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/tests-original.json |

## 絵：Dモード

| ファイル | 中身 | 大きさ | raw URL |
| --- | --- | --- | --- |
| img/t1_q47.jpg | Dモード テスト1 問47 の危険予測イラスト | 152KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/t1_q47.jpg |
| img/t1_q48.jpg | Dモード テスト1 問48 の危険予測イラスト | 125KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/t1_q48.jpg |
| img/t2_q47.jpg | Dモード テスト2 問47 の危険予測イラスト | 130KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/t2_q47.jpg |
| img/t2_q48.jpg | Dモード テスト2 問48 の危険予測イラスト | 125KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/t2_q48.jpg |
| img/t3_q47.jpg | Dモード テスト3 問47 の危険予測イラスト | 103KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/t3_q47.jpg |
| img/t3_q48.jpg | Dモード テスト3 問48 の危険予測イラスト | 130KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/t3_q48.jpg |
| img/t4_q47.jpg | Dモード テスト4 問47 の危険予測イラスト | 125KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/t4_q47.jpg |
| img/t4_q48.jpg | Dモード テスト4 問48 の危険予測イラスト | 103KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/t4_q48.jpg |
| img/t5_q47.jpg | Dモード テスト5 問47 の危険予測イラスト | 130KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/t5_q47.jpg |
| img/t5_q48.jpg | Dモード テスト5 問48 の危険予測イラスト | 125KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/t5_q48.jpg |

## 絵：オリジナルモード

| ファイル | 中身 | 大きさ | raw URL |
| --- | --- | --- | --- |
| img/o/h1.svg | 危険予測の図 h1（SVG） | 9KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/o/h1.svg |
| docs/gpt/images/original/h1.png | 危険予測の図 h1（同じ絵のPNG） | 22KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/images/original/h1.png |
| img/o/h10.svg | 危険予測の図 h10（SVG） | 9KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/o/h10.svg |
| docs/gpt/images/original/h10.png | 危険予測の図 h10（同じ絵のPNG） | 20KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/images/original/h10.png |
| img/o/h2.svg | 危険予測の図 h2（SVG） | 10KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/o/h2.svg |
| docs/gpt/images/original/h2.png | 危険予測の図 h2（同じ絵のPNG） | 27KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/images/original/h2.png |
| img/o/h3.svg | 危険予測の図 h3（SVG） | 10KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/o/h3.svg |
| docs/gpt/images/original/h3.png | 危険予測の図 h3（同じ絵のPNG） | 24KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/images/original/h3.png |
| img/o/h4.svg | 危険予測の図 h4（SVG） | 19KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/o/h4.svg |
| docs/gpt/images/original/h4.png | 危険予測の図 h4（同じ絵のPNG） | 39KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/images/original/h4.png |
| img/o/h5.svg | 危険予測の図 h5（SVG） | 9KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/o/h5.svg |
| docs/gpt/images/original/h5.png | 危険予測の図 h5（同じ絵のPNG） | 23KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/images/original/h5.png |
| img/o/h6.svg | 危険予測の図 h6（SVG） | 10KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/o/h6.svg |
| docs/gpt/images/original/h6.png | 危険予測の図 h6（同じ絵のPNG） | 31KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/images/original/h6.png |
| img/o/h7.svg | 危険予測の図 h7（SVG） | 9KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/o/h7.svg |
| docs/gpt/images/original/h7.png | 危険予測の図 h7（同じ絵のPNG） | 49KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/images/original/h7.png |
| img/o/h8.svg | 危険予測の図 h8（SVG） | 10KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/o/h8.svg |
| docs/gpt/images/original/h8.png | 危険予測の図 h8（同じ絵のPNG） | 22KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/images/original/h8.png |
| img/o/h9.svg | 危険予測の図 h9（SVG） | 10KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/o/h9.svg |
| docs/gpt/images/original/h9.png | 危険予測の図 h9（同じ絵のPNG） | 21KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/images/original/h9.png |
| img/o/sign_closed.svg | 標識 sign_closed（SVG） | 8KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/o/sign_closed.svg |
| docs/gpt/images/original/sign_closed.png | 標識 sign_closed（同じ絵のPNG） | 25KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/images/original/sign_closed.png |
| img/o/sign_max30.svg | 標識 sign_max30（SVG） | 8KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/o/sign_max30.svg |
| docs/gpt/images/original/sign_max30.png | 標識 sign_max30（同じ絵のPNG） | 32KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/images/original/sign_max30.png |
| img/o/sign_max40.svg | 標識 sign_max40（SVG） | 8KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/o/sign_max40.svg |
| docs/gpt/images/original/sign_max40.png | 標識 sign_max40（同じ絵のPNG） | 30KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/images/original/sign_max40.png |
| img/o/sign_noentry.svg | 標識 sign_noentry（SVG） | 8KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/o/sign_noentry.svg |
| docs/gpt/images/original/sign_noentry.png | 標識 sign_noentry（同じ絵のPNG） | 20KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/images/original/sign_noentry.png |
| img/o/sign_noparking.svg | 標識 sign_noparking（SVG） | 8KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/o/sign_noparking.svg |
| docs/gpt/images/original/sign_noparking.png | 標識 sign_noparking（同じ絵のPNG） | 23KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/images/original/sign_noparking.png |
| img/o/sign_nostopping.svg | 標識 sign_nostopping（SVG） | 8KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/o/sign_nostopping.svg |
| docs/gpt/images/original/sign_nostopping.png | 標識 sign_nostopping（同じ絵のPNG） | 24KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/images/original/sign_nostopping.png |
| img/o/sign_oneway.svg | 標識 sign_oneway（SVG） | 8KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/o/sign_oneway.svg |
| docs/gpt/images/original/sign_oneway.png | 標識 sign_oneway（同じ絵のPNG） | 9KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/images/original/sign_oneway.png |
| img/o/sign_slow.svg | 標識 sign_slow（SVG） | 8KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/o/sign_slow.svg |
| docs/gpt/images/original/sign_slow.png | 標識 sign_slow（同じ絵のPNG） | 26KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/images/original/sign_slow.png |
| img/o/sign_stop.svg | 標識 sign_stop（SVG） | 8KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/img/o/sign_stop.svg |
| docs/gpt/images/original/sign_stop.png | 標識 sign_stop（同じ絵のPNG） | 23KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/images/original/sign_stop.png |

## 配布ファイル（ダウンロードボタン用）

GPT が中身を読む必要はありません。サイトのダウンロードボタンからこの URL を開ければ十分です。

| ファイル | 中身 | 大きさ | raw URL |
| --- | --- | --- | --- |
| files/t1_q.pptx | Dモード テスト1 問題（日本語＋英語） PPTX | 462KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/t1_q.pptx |
| files/t1_q.pdf | Dモード テスト1 問題（日本語＋英語） PDF | 686KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/t1_q.pdf |
| files/t1_k.pptx | Dモード テスト1 答えと説明（日本語＋インドネシア語） PPTX | 488KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/t1_k.pptx |
| files/t1_k.pdf | Dモード テスト1 答えと説明（日本語＋インドネシア語） PDF | 747KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/t1_k.pdf |
| files/t2_q.pptx | Dモード テスト2 問題（日本語＋英語） PPTX | 438KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/t2_q.pptx |
| files/t2_q.pdf | Dモード テスト2 問題（日本語＋英語） PDF | 666KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/t2_q.pdf |
| files/t2_k.pptx | Dモード テスト2 答えと説明（日本語＋インドネシア語） PPTX | 464KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/t2_k.pptx |
| files/t2_k.pdf | Dモード テスト2 答えと説明（日本語＋インドネシア語） PDF | 723KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/t2_k.pdf |
| files/t3_q.pptx | Dモード テスト3 問題（日本語＋英語） PPTX | 416KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/t3_q.pptx |
| files/t3_q.pdf | Dモード テスト3 問題（日本語＋英語） PDF | 652KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/t3_q.pdf |
| files/t3_k.pptx | Dモード テスト3 答えと説明（日本語＋インドネシア語） PPTX | 441KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/t3_k.pptx |
| files/t3_k.pdf | Dモード テスト3 答えと説明（日本語＋インドネシア語） PDF | 707KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/t3_k.pdf |
| files/t4_q.pptx | Dモード テスト4 問題（日本語＋英語） PPTX | 412KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/t4_q.pptx |
| files/t4_q.pdf | Dモード テスト4 問題（日本語＋英語） PDF | 655KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/t4_q.pdf |
| files/t4_k.pptx | Dモード テスト4 答えと説明（日本語＋インドネシア語） PPTX | 437KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/t4_k.pptx |
| files/t4_k.pdf | Dモード テスト4 答えと説明（日本語＋インドネシア語） PDF | 715KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/t4_k.pdf |
| files/t5_q.pptx | Dモード テスト5 問題（日本語＋英語） PPTX | 439KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/t5_q.pptx |
| files/t5_q.pdf | Dモード テスト5 問題（日本語＋英語） PDF | 677KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/t5_q.pdf |
| files/t5_k.pptx | Dモード テスト5 答えと説明（日本語＋インドネシア語） PPTX | 464KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/t5_k.pptx |
| files/t5_k.pdf | Dモード テスト5 答えと説明（日本語＋インドネシア語） PDF | 733KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/t5_k.pdf |
| files/o/t1_q.pptx | オリジナル テスト1 問題（日本語＋英語） PPTX | 311KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/o/t1_q.pptx |
| files/o/t1_q.pdf | オリジナル テスト1 問題（日本語＋英語） PDF | 545KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/o/t1_q.pdf |
| files/o/t1_k.pptx | オリジナル テスト1 答えと説明（日本語＋インドネシア語） PPTX | 339KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/o/t1_k.pptx |
| files/o/t1_k.pdf | オリジナル テスト1 答えと説明（日本語＋インドネシア語） PDF | 622KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/o/t1_k.pdf |
| files/o/t2_q.pptx | オリジナル テスト2 問題（日本語＋英語） PPTX | 285KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/o/t2_q.pptx |
| files/o/t2_q.pdf | オリジナル テスト2 問題（日本語＋英語） PDF | 540KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/o/t2_q.pdf |
| files/o/t2_k.pptx | オリジナル テスト2 答えと説明（日本語＋インドネシア語） PPTX | 312KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/o/t2_k.pptx |
| files/o/t2_k.pdf | オリジナル テスト2 答えと説明（日本語＋インドネシア語） PDF | 618KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/o/t2_k.pdf |
| files/o/t3_q.pptx | オリジナル テスト3 問題（日本語＋英語） PPTX | 255KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/o/t3_q.pptx |
| files/o/t3_q.pdf | オリジナル テスト3 問題（日本語＋英語） PDF | 499KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/o/t3_q.pdf |
| files/o/t3_k.pptx | オリジナル テスト3 答えと説明（日本語＋インドネシア語） PPTX | 282KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/o/t3_k.pptx |
| files/o/t3_k.pdf | オリジナル テスト3 答えと説明（日本語＋インドネシア語） PDF | 580KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/o/t3_k.pdf |
| files/o/t4_q.pptx | オリジナル テスト4 問題（日本語＋英語） PPTX | 280KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/o/t4_q.pptx |
| files/o/t4_q.pdf | オリジナル テスト4 問題（日本語＋英語） PDF | 523KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/o/t4_q.pdf |
| files/o/t4_k.pptx | オリジナル テスト4 答えと説明（日本語＋インドネシア語） PPTX | 307KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/o/t4_k.pptx |
| files/o/t4_k.pdf | オリジナル テスト4 答えと説明（日本語＋インドネシア語） PDF | 597KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/o/t4_k.pdf |
| files/o/t5_q.pptx | オリジナル テスト5 問題（日本語＋英語） PPTX | 278KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/o/t5_q.pptx |
| files/o/t5_q.pdf | オリジナル テスト5 問題（日本語＋英語） PDF | 529KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/o/t5_q.pdf |
| files/o/t5_k.pptx | オリジナル テスト5 答えと説明（日本語＋インドネシア語） PPTX | 306KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/o/t5_k.pptx |
| files/o/t5_k.pdf | オリジナル テスト5 答えと説明（日本語＋インドネシア語） PDF | 606KB | https://raw.githubusercontent.com/taigaclaud/gentsuki/main/files/o/t5_k.pdf |

## 入れていないもの

- 表計算用のCSV（中身は JSON と同じ）と、全部入りの zip は置いていません。zip は大きすぎて GPT に貼れないため、ここでは小さいファイルに分けています。
- GitHub の画面で見るときは https://github.com/taigaclaud/gentsuki/blob/main/docs/gpt/README.md から開けます。
