# Survey Family Game

A Filipino survey game-show board. The TV shows the board, the game master runs
the round from their phone.

## How a round goes

1. Open the site on a TV browser. It shows a QR code and a four-character room
   code.
2. The game master scans it, which opens `play.html#CODE` on their phone.
3. The phone offers a random question, another one, or a custom one. The answer
   board is not shown to the master.
4. Tapping start puts the question on the TV with blank numbered tiles.
5. The master types what players shout. Right answers flip the tile open; wrong
   ones stamp a strike. Three strikes ends the round and the rest of the board
   is revealed.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The TV board. Lobby with QR, then the playing board. Pure display. |
| `play.html` | The game master's phone screen. Owns the questions and the scoring. |
| `game.js` | Question bank, answer matcher, room codes, realtime helper. |
| `audio.js` | Music bed and effects. Uses `sfx/*.mp3` if present, synth otherwise. |
| `api/question.js` | Builds an answer board from a typed question. |

The TV is deliberately dumb: it is told what to reveal, so the answer bank never
reaches it. All game logic runs on the master's phone.

## Sound

Everything is generated with Web Audio, so there are no audio files and nothing
to license. `audio.js` holds a looping D-minor vamp at 104bpm for the bed, three
rising bells for a right answer, a two-tone buzzer for a wrong one, and a chime
at the end of a round. The bed ducks while an effect plays.

Browsers refuse to play audio until someone interacts with the page, so the TV
lobby carries a sound button that has to be tapped once. After that the bed
loops and effects fire on their own.

Recorded effects take priority when they exist. Put `correct.mp3` or
`wrong.mp3` in `sfx/` and that sound is used in place of the synthesised one;
leave either out and the synth covers it. The bed stays synthesised, since it
has to loop seamlessly for as long as a session runs.

## Custom questions

`api/question.js` takes a question the game master typed and asks a model for
the answers a hundred Filipinos would give, with points and aliases, in the
same shape as the built-in bank. The master never sees the result — the board
goes straight to the TV, so writing your own question is as blind as picking a
ready-made one.

It needs `ANTHROPIC_API_KEY` set in the Vercel project's environment variables.
Without it the endpoint returns a clear error and the built-in questions still
work.

## Realtime

Supabase Realtime broadcast, project `survey-family-game` in ap-southeast-2. No
tables and no rows are written — messages are ephemeral and only reach devices
on the same `survey-<CODE>` channel. The key in `game.js` is the publishable
key, which is meant to be public.

Messages, all phone to TV except the first:

| Message | Carries |
| --- | --- |
| `hello` / `tv-here` | pairing handshake |
| `start` | question text and how many tiles to draw |
| `reveal` | tile index, answer text, points, running score |
| `strike` | strike count |
| `roundover` | the tiles still unopened, plus a closing line |
| `lobby` | back to the QR screen |

## Answer matching

Guesses are matched loosely so spelling and Taglish variants still count:

- diacritics and punctuation stripped
- common Tagalog verb affixes removed, so `nagsisindi`, `magsindi` and
  `kandila` all reach the same tile
- per-answer alias lists: `nanonood ng TV` should reach the Netflix answer
- edit distance of 1 on longer words, for typos

Each answer carries `t` (board text), `p` (points) and `a` (aliases). When a
fair answer gets rejected, the fix is almost always another alias.

## Deploying

Static files, no build step. Vercel detects no framework; leave the build and
output settings empty.

## Still to build

- Players joining on their own phones and taking turns, instead of one master
  typing for everyone
- Questions generated on the fly rather than picked from this file
- Content ratings per question, so a classroom session can filter out the
  cheeky ones
