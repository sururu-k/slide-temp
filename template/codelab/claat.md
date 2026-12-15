summary: TOTP（時刻から作る使い捨てのパスワード）を 9 行の Python で計算して、認証アプリと同じ 6 桁が出ることを確かめる
id: totp-in-nine-lines
categories: security
tags: beginner
status: Draft
authors: 村上 大岳
Feedback Link: https://github.com/sururu-k/slide-temp/issues

# 9 行の Python で TOTP を計算する

## はじめに
Duration: 0:02:00

> 見本のコードラボ（claat 形式）。発表「なぜ二段階認証は安全なのか」の手を動かす版。

このコードラボでは、認証アプリが出す 6 桁の数字を、自分で書いた 9 行の Python で計算します。

### 作るもの

- 秘密と今の時刻から 6 桁を計算する関数 `totp()`

### 学ぶこと

- 6 桁の数字が、端末とサービスで別々に計算されていること
- 時刻を 30 秒ごとの番号にする理由

### 必要なもの

- Python 3.10 以上
- ターミナル

<aside class="negative">
ここで書くコードは説明のためのものです。本番のサービスでは、検証済みのライブラリを使ってください。
</aside>

## セットアップ
Duration: 0:03:00

作業用のフォルダを作ります。追加で入れるものはありません（標準ライブラリだけを使います）。

```console
mkdir totp-lab && cd totp-lab
python3 --version
```

`Python 3.10` 以上と出れば準備はできています。

## 時刻を番号にする
Duration: 0:05:00

TOTP は、今の時刻を 30 秒ごとに区切った番号を使います。`totp.py` を作り、次を書きます。

```python
import time

counter = int(time.time()) // 30
print(counter)
```

```console
python3 totp.py
```

30 秒待ってもう一度動かすと、番号が 1 増えます。

<aside class="positive">
番号が同じ間は、同じ 6 桁が出ます。これが「30 秒で変わる」の正体です。
</aside>

## 秘密と混ぜて 6 桁にする
Duration: 0:08:00

`totp.py` を、次の内容に書き換えます。

```python
import hmac, hashlib, struct, time

def totp(secret: bytes, step: int = 30, digits: int = 6) -> str:
    counter = int(time.time()) // step
    msg = struct.pack(">Q", counter)
    mac = hmac.new(secret, msg, hashlib.sha1).digest()
    offset = mac[-1] & 0x0F
    code = struct.unpack(">I", mac[offset:offset + 4])[0] & 0x7FFFFFFF
    return str(code % 10 ** digits).zfill(digits)

print(totp(b"12345678901234567890"))
```

```console
python3 totp.py
```

6 桁の数字が出れば成功です。

## 規格の例と突き合わせる
Duration: 0:05:00

RFC 6238 の付録には、決まった秘密と決まった時刻での答えの表があります。時刻を固定して、表と同じ数が出るかを確かめます。

1. `totp()` の `time.time()` を、引数で渡した時刻に置き換える
2. RFC 6238 の付録 B にある時刻と、SHA-1 の行の答え（8 桁）を使う
3. `digits=8` にして比べる

<aside class="positive">
表と同じ数が出れば、あなたの関数は規格どおりに計算できています。
</aside>

## まとめと次のステップ
Duration: 0:02:00

### できたこと

- 時刻を 30 秒ごとの番号にした
- 秘密と混ぜて、6 桁に切り詰めた
- 規格の例と突き合わせた

### 次のステップ

- RFC 4226（HOTP）を読み、時刻の代わりに回数を使う方式と比べる
- 偽のサイトでの中継を防ぐ方式（セキュリティキー）を調べる
