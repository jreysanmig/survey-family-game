# Survey Family Game

A Filipino survey game-show board for a TV or laptop browser, landscape-first.

A Taglish question appears, players type answers, and matches open as numbered
tiles with points. Three wrong guesses end the round.

## Running it

`index.html` is self-contained — no build step, no dependencies. Open it in a
browser, or deploy the folder as a static site.

## Answer matching

Guesses are matched loosely so spelling and Taglish variants still count:

- diacritics and punctuation stripped
- common Tagalog verb affixes removed (`nagsisindi`, `magsindi` and `kandila`
  all reach the same slot)
- per-answer alias lists (`nanonood ng TV` matches the Netflix/YouTube answer)
- edit distance of 1 on longer words, for typos

Each answer in `QUESTIONS` carries `t` (board text), `p` (points) and `a`
(aliases). Adding aliases is how you fix a wrong rejection.

## Still to build

Multiplayer: session creation, QR joining, turn order, and websocket sync
between the TV board and players' phones. Right now everyone types on the one
device.
