# GPTに貼る指示文

下の枠の中をそのまま GPT に貼る。ファイルのアップロードは要らない。

```text
原付（原動機付自転車）学科試験の練習サイトを作ってください。HTML・CSS・JavaScript だけの Web ページで、スマホで使えるものにしてください。

資料はすべて GitHub の公開リポジトリにあります。まず次の2つを開いて読んでください。
- 資料の一覧（各ファイルの URL つき）：https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/README.md
- 仕様書：https://raw.githubusercontent.com/taigaclaud/gentsuki/main/docs/gpt/SPEC.md

仕様書が正です。画面・言葉・動きは仕様書と、今動いているサイトのソース（index.html と learn.js）に合わせてください。いちばん確実なのは、今のサイトのファイル（index.html、learn.js、tests.json、tests-original.json、img/、files/）をそのまま使うことです。作り直す場合も、これを見本にしてください。

問題データは docs/gpt/data/ に、モード（menkyodojo と original）ごと・1回分ずつ分けて置いてあります。必要なファイルを README.md の URL から開いてください。問題文・訳・正解・説明・根拠の文章は書き換えたり、要約したり、足したりしないでください。

作ったら、仕様書の最後の「できあがりの確認」の項目を1つずつ確かめて、結果を一覧で教えてください。
```

GPT が URL を開けないと言ったときは、README.md の URL から必要なファイル（まず SPEC.md、次に data の meta.json・test1.json など）を開いて中身を貼る。docs/gpt の中のファイルはどれも 70KB 以下なので、1つずつ貼れる。
