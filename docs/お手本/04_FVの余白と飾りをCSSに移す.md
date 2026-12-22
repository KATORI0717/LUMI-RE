# お手本04　FVの余白・飾りをCSSに移す

この回のゴール：
- FV のブロックに入れた **余白・文字の大きさ・色** を外して、`style.css` にまとめる
- 見た目は **今とほぼ同じ**（変わらなければ成功）
- いらなくなった `!important` を消す

## なぜ移すの？

ブロックの設定画面で入れた値は、HTML に直接書き込まれます。

```html
<div class="lp-fv__offer" style="margin-top:48px; padding-top:24px; …">
```

この `style="…"` は、`style.css` より強いです。だから、スマホ用の余白を CSS で書くときに `!important` が必要でした。
ブロックの設定を外せば `style.css` だけで決まるので、`!important` がいらなくなり、直す場所も1つになります。

### ブロックに残すもの・CSS に移すもの

| ブロックに残す | CSS に移す |
|---|---|
| 文字・画像・リンク | パディング・マージン・ブロックの間隔 |
| 並べ方（カラム 60/40・横並び・縦積み・折り返しなし） | 文字の大きさ・文字間隔・斜体 |
| 配置（全幅・幅広） | 文字の色・背景色 |
| クラス名 | 最小の高さ・文字の右寄せ／中央寄せ |

---

## 進める順番（大事）

**① クラス名を足す → ② CSS を書く → ③ ブロックの設定を外す → ④ `!important` を消す**

先に CSS を書いても、ブロックの設定のほうが強いので、見た目はほとんど変わりません。そのあと設定を1つずつ外していけば、「外したら変わった ＝ その部分の CSS が違う」とすぐに気づけます。

始める前に、Local の Export で `lumiere_04_前.zip` を保存しておきます。

---

## 1. クラス名を2つ足す

文字の大きさや色が付いているのに、クラス名がない段落が2つあります。
固定ページの編集画面で段落を選び、**高度な設定 → 追加 CSS クラス** に入れて、保存します。

| 段落 | クラス名 |
|---|---|
| 肌管理トライアル | `lp-fv__trial` |
| ＼まずはお気軽にご相談ください／ | `lp-fv__cta-text` |

---

## 2. style.css を書く（★自分で打つ）

`/* 追加 */` の行を足します。「新しく作る」と書いたものは、まるごと打ちます。

### ① FV 全体（新しく作る）
`.lp-fv .wp-block-cover__background` の **上** に書きます。

```css
/* ==============================
   FV
   ============================== */
.wp-block-cover.lp-fv {
    min-height: 680px;
    padding: 80px 40px;
    color: var(--wp--preset--color--contrast);
}
```

`.wp-block-cover.lp-fv` は、間に **スペースを入れません**。「両方のクラスが付いている要素」という意味です。
WordPress も `.wp-block-cover` に余白を付けているので、クラスを2つ書いて、こちらを強くしています。

### ② 英字とタグ
`.lp-fv__en` は新しく作ります。`.lp-fv__tag` の上に書きます。

```css
.lp-fv .lp-fv__en {
    font-family: "Cormorant Garamond", serif;
    font-size: 1.125rem;
    font-style: italic;
    font-weight: 400;
    color: var(--wp--preset--color--accent);
}
.lp-fv .lp-fv__tag {
    display: inline-block;
    padding: 0.3em 1.2em;
    border-radius: 999px;
    background-color: var(--wp--preset--color--accent-3);   /* 追加 */
    font-size: 0.875rem;                                    /* 追加 */
    letter-spacing: 0.1em;                                  /* 追加 */
}
```

### ③ リード文・特徴・丸いバッジ
`.lp-fv__title` の下に書きます。`.lp-fv__feature` 以外は新しく作ります。

```css
.lp-fv .lp-fv__lead {
    letter-spacing: 0.08em;
}
.lp-fv .lp-fv__features {
    gap: 0;
    margin-top: 32px;
    margin-bottom: 32px;
}
.lp-fv .lp-fv__feature {
    gap: 8px;               /* 追加 */
    padding: 0 1.5em;
    font-size: 0.8125rem;   /* 追加 */
    text-align: center;
}
```

`.lp-badge .wp-block-button__link` の上に、これも足します。

```css
.lp-fv .lp-fv__badges {
    gap: 16px;
}
```

`gap` は「ブロックの間隔」と同じ意味です。

### ④ 価格の帯

```css
.lp-fv .lp-fv__offer {
    margin-top: 48px;     /* 追加 */
    padding: 24px 40px;   /* 追加 */
    border: 1px solid rgba(255, 255, 255, 0.9);
    /* …この下は今のまま… */
}
.lp-fv .lp-fv__limited {
    display: grid;
    place-items: center;
    width: 72px;
    height: 72px;
    padding: 0;
    border-radius: 50%;
    background-color: var(--wp--preset--color--accent-3);   /* 追加 */
    font-size: 0.8125rem;
    line-height: 1.4;
    text-align: center;                                     /* 追加 */
}
```

`.lp-fv__limited` の下に、新しく2つ作ります。

```css
.lp-fv .lp-fv__trial {
    font-size: 0.8125rem;
}
.lp-fv .lp-fv__cta-text {
    font-size: 0.75rem;
    color: var(--wp--preset--color--accent);
}
```

### ⑤ 注記（新しく作る）
`/* スマホ781px以下 */` のすぐ **上** に書きます。

```css
.lp-fv .lp-fv__note {
    max-width: var(--wp--style--global--wide-size);
    margin-top: 12px;
    margin-bottom: 12px;
    font-size: 0.6875rem;
    text-align: right;
    color: var(--wp--preset--color--contrast-2);
}
```

ここだけは、今の見た目から **2つ良くしています**。
- `max-width`：帯と同じ幅（1200px）にして、注記の右端を帯の右端にそろえる
- `color`：薄いグレー（contrast-3）から、読みやすいグレー（contrast-2）に変える。「自由診療」「個人差」は読んでもらう必要がある文だからです

### ⑥ スマホ用
`@media (max-width: 781px) {` のすぐ下（中のいちばん上）に足します。

```css
    .lp-fv .lp-fv__en {
        font-size: 0.875rem;
    }
```

18px だった英字は、WordPress がスマホで自動的に約14px に縮めていました。CSS に移すと自動では縮まないので、自分で書きます。

> **rem の計算**：1rem = 16px です。14px なら 14 ÷ 16 = 0.875rem、13px なら 0.8125rem になります。

---

## 3. ブロックの設定を外す

### 外し方
1. 左上の **リスト表示** から、ブロックを選ぶ
2. 右側の **スタイル** タブ（半分黒い丸のアイコン）を開く。タブがなければ、そのまま下へ
3. パネル名の右の **︙** →「**すべてリセット**」

「寸法」のパネルは、「サイズ」と表示されることもあります。

### 外すもの

| ブロック | タイポグラフィ | 寸法 | 色 |
|---|---|---|---|
| カバー（`lp-fv`） | ― | すべてリセット | **テキストだけ** リセット ⚠️ |
| Skin Care Clinic in Shibuya | すべてリセット | ― | テキスト |
| はじめての肌管理に。 | すべてリセット | ― | 背景 |
| リード文（毛穴も、くすみも…） | すべてリセット | ― | ― |
| 特徴3つの外側（`lp-fv__features`） | ― | すべてリセット | ― |
| 特徴1つずつ（`lp-fv__feature`）×3 | すべてリセット | すべてリセット | ― |
| 丸いバッジの外側（`lp-fv__badges`） | ― | すべてリセット | ― |
| 価格の帯（`lp-fv__offer`） | ― | すべてリセット | ― |
| 初回限定（`lp-fv__limited`） | すべてリセット | ― | 背景 |
| 肌管理トライアル | すべてリセット | ― | ― |
| まずはお気軽にご相談ください | すべてリセット | ― | テキスト |
| 注記（※自由診療です…） | すべてリセット | すべてリセット | テキスト |

> ⚠️ **カバーの「色」は、「すべてリセット」を押さないでください。** 写真の上に重ねている「オーバーレイ」の設定まで消えてしまいます。「テキスト」だけを外します。

### 外さないもの
- **レイアウト**（横並び・縦積み・配置・折り返し）
- **配置**（全幅・幅広）と、カラムの幅 60%／40%
- アイコン画像の幅 32px
- クラス名

文字の中央寄せ・右寄せが残っていたら、ツールバーの配置アイコンから外してください。

3〜4個外すごとに **保存 → サイトを再読み込み** して、見た目を確かめると安心です。
間違えたときは ⌘Z で戻せます。

---

## 4. `!important` を消す

**3が全部終わってから** 行います。`@media` の中の、次の3か所を直します。

```css
    .lp-fv .wp-block-cover__image-background {
        height: 360px;
        object-position: 62% 0%;       /* !important を消す */
    }
```

```css
    .wp-block-cover.lp-fv {            /* .lp-fv から変更 */
        padding-top: 300px;            /* !important を消す */
        padding-right: 20px;           /* !important を消す */
        padding-left: 20px;            /* !important を消す */
    }
```

```css
    .lp-fv .lp-fv__offer {
        flex-direction: column;
        gap: 20px;
        justify-content: center;
        padding: 24px 20px;            /* !important を消す */
        text-align: center;
    }
```

2つ目は、**名前も `.wp-block-cover.lp-fv` に変えます**。`.lp-fv` だけだと、2の①で書いた PC 用より弱くなり、スマホの余白が効きません。

### 残していい `!important`（3つ）
`.lp-fv .wp-block-cover__background` の `background`（PC用・スマホ用）と `opacity` です。
カバーのオーバーレイの色は、WordPress 側でも `!important` が付いているので、グラデーションに変えるために必要です。

---

## 5. 写真をきれいにする

今の FV の写真は、横1024px の小さいサイズが使われています（元の写真は横2400px・約300KB なので、大きいほうを使っても重くなりません）。

1. カバーを選ぶ → 右側の **設定** タブ（歯車）
2. **解像度** を「大」→「**フルサイズ**」に変える
3. 保存

ページの最後に空の段落が1つあるので、ついでに消しておきます。

---

## 6. 確認

| 確認するところ | OK の状態 |
|---|---|
| PC：FV 全体 | 文字の位置・余白が前と同じ |
| PC：注記 | 右端が帯の右端とそろい、前より読みやすい |
| スマホ：写真 | 上に写真、その下に文字 |
| スマホ：左右の余白 | 20px ずつあいている |
| スマホ：帯 | 縦に並んで、はみ出していない |

### 違うとき
| 見え方 | 見直すところ |
|---|---|
| スマホで文字が写真に重なる | 4の2つ目。名前を `.wp-block-cover.lp-fv` に変えたか |
| 色や大きさが変わらない | そのブロックの設定が残っていないか |
| 肌管理トライアルの文字が大きい | 1のクラス名の打ち間違い（`_` は2つ） |
| ある場所から下の飾りが全部消えた | その直前の `}` や `;` の抜け |

---

## 7. コミット

```bash
cd /Users/katoriayumi/project/lumiere-lp && git add -A && git commit -m "LUMIÈRE：FVの余白・文字・色をstyle.cssに移動" && git push
```

ブロックの変更は GitHub に入らないので、Local の Export で `lumiere_04_FV.zip` も保存しておきます。

次のセクションからは、最初から「ブロックは並べるだけ、見た目は style.css」で作ります。
