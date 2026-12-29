# jun-ctf-lab

A bilingual, mobile-friendly Capture the Flag (CTF) learning lab for cybersecurity beginners.

スマートフォン対応のCTF実践学習ラボ。合成された演習データを解析し、Flagを発見することでセキュリティ技術を学びます。

## Features / 機能

- 18 original exercises across 6 tracks (beginner, intermediate, advanced): Web, Forensics, Crypto, Reversing, Pwn, Misc.
- Downloadable synthetic PCAP, PNG, logs, assembly, memory maps and text files.
- Flag validation (SHA-256), hints, explanations, points, progress and skill map.
- Japanese / English UI; local browser progress storage and JSON export.

## Run locally / ローカル起動

Requires Python 3. No installation or API key is needed.

```sh
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000 in your browser. Select a challenge, examine its data, and submit the flag. Forensics files can be downloaded and inspected with Wireshark or other local tools.

ブラウザで localhost:8000 を開き、問題を選択してください。演習データは端末内で解析できます。

## Tests / テスト

Requires Node.js 22+.

```sh
node --check dist/app.js
node test.mjs
```

Tests cover all 18 challenge records and answer hashes, artifacts, navigation, filters, language switching, hints, wrong/correct/repeated submissions, history, and points using a simulated DOM. These are not real-device browser tests.

Regenerate the synthetic files and challenge data with:

```sh
python3 make_challenges.py
```

## Project layout / 構成

- `dist/`: standalone static application.
- `dist/challenges.json`: bilingual challenge records with answer hashes.
- `dist/files/`: 18 original practice artifacts.
- `make_challenges.py`: reproducible artifact generator.
- `test.mjs`: automated checks.

## Safety and limitations / 安全性と制限

All exercise data is synthetic; do not test systems without authorization. There is no live vulnerable server, remote code execution, sandbox, AI tutor, online leaderboard, or account sync. Flag hashes and generator/test answers are visible in source: this is a learning tool, not a tamper-resistant competition. Progress is stored in localStorage and may be erased by clearing browser data.

jun-packet-lab and jun-memory-lab are planned integration targets; direct APIs are not implemented.

## License

MIT — see LICENSE.
