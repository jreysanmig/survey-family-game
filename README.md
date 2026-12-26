# Survey Family Game

A Filipino survey game-show board. The TV shows the board, the game master runs
the round from their phone.

## How a round goes

1. Open the site on a TV browser. It shows a QR code and a four-character room
   code. The host scans it and runs the game from their phone. Buzzer phones
   are optional: they scan the same QR, choose "I am playing" and pick a team.
   Opened on a phone, or on any screen held upright, the site shows a guide
   instead: pick a big screen (a smart TV's browser, a laptop, a tablet turned
   sideways), go to survey-family.vercel.app (with Share link where the phone
   can share), then scan the QR to host the game or to connect team buzzers. A tablet turned sideways loses the guide by itself, and
   **Use this screen anyway** hides it for the visit.
2. Each round opens with its card on the TV (Round 1 also names the teams).
   A few seconds later the board goes up by itself with the question hidden
   (FACE-OFF), and the host's Start Face-off button, greyed out until then, wakes up.
3. **Start Face-off** puts the question on the board. A buzzer phone is always live: a press makes that team's name pill glow on the TV for three
   seconds, and presses while it is lit are ignored. Until the host says who buzzed first, the room's QR
   code sits under the board so buzzer phones can still join.
4. Face-off: the host's phone asks **Who buzzed first?** in a modal in the middle of the screen, with the
   host's script for the face-off. It is required: nothing else works until a team is tapped, apart from the clock, which stays reachable below the modal in a bright gold ring (the question is visible on the phone, not the TV), and the
   TV keeps showing FACE-OFF (no question) until then. A buzzer press only tints that
   team's button on the phone, as a hint; it never picks, since players may be testing
   the buzzers or there may be none. The picked team's box says ANSWERING. Answers are tapped on the answer list (or
   typed). A miss shows a big X but is not a strike; a hit opens the tile and adds to the
   board total.
5. The phone judges the face-off by the real rules. The top answer wins at once.
   Otherwise the other team answers and the higher-ranked answer wins; a hit beats a
   miss. If both miss, nobody wins control: the host asks the same question again in the
   same order, starting with whoever buzzed first (there is no second buzzer round). The winner
   gets **Pass or Play** on its own (Pass hands the board to the other team). The
   menu has "Face-off winner (your call)" if the host needs to overrule.
6. The guessing team answers until the board is cleared or they reach the
   game's strike limit. Then the other team gets **one** answer: the TV shows
   CHANCE TO STEAL after the X's.
7. The board total, times the round's value (×1 to ×3, see below), goes to whoever
   won it: the guessing team for a cleared board or a failed steal, the
   stealing team for a good steal. The board never shows the multiple.
8. The TV stamps ROUND WON! on the winning team, then the board total counts into
   that team's score. If tiles are still hidden the
   host's bar offers **Reveal next** (one tile, from the bottom up) and
   **Reveal rest**; once every tile is up it offers Next round. After the last
   round it offers **Show the winner** instead, so the host can wrap up the
   board first; the tap puts the winner card on the TV.

To prevent slips, tapping an answer, typing one, or Wrong only selects
it: a bar at the bottom shows what will happen and the host confirms it with OK
(or cancels). Row taps are ignored while the Type box or the menu is open. Reveal next and Reveal rest (which only show what nobody got) act at once with no review, and Undo still takes them back. The Answers heading shows how many are up, e.g. (3/7) with a tick; unrevealed answers carry an eye icon and revealed ones a tick. The Answers heading is also the show/hide toggle (an eye icon in front of it; crossed out while the answers are hidden). The round multiplier (×2, ×3) sits under the round score at the top.

Each game has a **Game title** (Edit game, default "The Survey Family"; the game name stays a private label for the list). The TV opens a game with a title card (intro.js and Sound.gameIntro: four spotlights switch on and search a wall of pixels that is lit only where the beams land, a drum roll into the hit as the title stamps in, then a synthesised game-show theme with applause and cheering, played once; at the hit all four beams swing onto the middle, their pools overlapping into one big spotlit area behind the title). The card then holds, the title breathing and the beams swaying a little with a few sparkles, until the host taps **Start Round 1**: the title lifts away, Round 1's card plays and the host's phone goes straight to the face-off, locked until the board is up. The face-off opens with a modal in the middle of the host's screen: FACE-OFF, call 1 player from each team, the host's lines ("Top 6 are on the board", then the question) and the Who buzzed first? team buttons. Through the round the same yellow HOST strip as Fast Money's carries everything the host needs for the moment, in place of the instruction line above it. What to say comes one line per team, the team in bold, so the host knows who it is for, with (Read the question) as a cue inside the line, since the host reads it to every contestant before the answer, as on the show: "Team 1 – You got #3." then "Team 2 – You can still beat that. (Read the question)", "Team 1 – 2 strikes left. (Read the question)", "Nobody's on the board.", "Survey says…". What to do follows in brackets in a typewriter face: (Tap timer), (✓ Tap answer or ✕ Tap wrong) — typing stays optional — (Tap Play or Pass), (Tap Next round).

Confetti on the TV (`confetti.js`) is drawn on a canvas to match the backdrop:
metallic foil in gold, champagne and rose gold, with a few pink and sky
pieces, that turns over as it falls, darkening edge-on and flashing white as
it faces the light, plus fine glitter, curls of ribbon and the odd four-point
glint. It showers over a cleared board and, lighter, the winner screen, bursts out of
the ROUND WON banner, and keeps falling on the Fast Money win and thank-you
screens, as a light fall (lighter still on the thank-you card).
menu has **Undo**, which goes back one confirmed action at a time and restores
everything: opened tiles, strikes, steal, board total, team scores and the TV's
board. The host can also switch the guessing team from the menu. **Swap team sides on this phone** (also in the menu) mirrors the team boxes and team buttons for a host facing away from the board; it only affects that phone, is remembered, and the default stays left team on the left. Tapping an
answer or Wrong also stops the clock; when the clock runs out the TV takes TIME!
away after the sound.

The TV plays its animations one at a time, in order: an opened tile, the X's,
CHANCE TO STEAL, ROUND WON, then the score count-up. The host's buttons are
dimmed for exactly that long (the durations live in `ANIM` in `game.js`), so a tap
can't land in the middle of an animation. Tiles shown after the round chime
like any other reveal.

The host's phone keeps each stage to what it needs: scores and the board total
in a strip on top (the guessing team's box is outlined and shows its strikes),
one status line, and a pinned bar at the bottom (Start Face-off → Wrong / clock /
Type → Reveal next / Reveal rest → Next round, plus a "more" menu
for switching the guessing team, the clock length and stopping the game, which has to be held for three seconds). Answers
are scored by tapping their row; Type opens a box at the top of the screen so the
keyboard never covers it. The clock button starts a countdown with the last
length used.

If the host's phone reloads mid-game it comes back to the same round, stage
and scores. The state is kept in that browser's local storage per room code,
for up to 12 hours, and is cleared when the host leaves the game, the last
round finishes, or they sign out.

## Games, rounds and teams

There is no wizard. **New game** opens one overview screen that already holds a
playable game: a card with the name, teams, rounds and strikes (the pencil opens
"Edit game", and a swap button flips the team sides), then the list of rounds
("Tap a question to edit"). The screen has only **Cancel**, **Save** (both back to
the games list) and **Start**, so a new host can be playing in three taps:
New game, Start, Start Face-off. Editing the details or a round has only Save and
Cancel, and Cancel puts back what was there. "Delete this game" is at the bottom of
Edit game for saved games. There are always two teams. Buzzer phones are extras
that scan the QR, join as a player and pick the left or right team, and the
host can start without any of them.

Each round and each Fast Money question in the overview has a refresh button
next to its pencil: one tap swaps in another board from the pack, by the same
rules as **Another board** (rounds skip Fast Money boards, Fast Money takes
them from a category the others lack, nothing repeats in the game), and a
round keeps what it is worth. If the host typed or changed that board, it asks
first. The button hides while Reorder is on.

**New game** is for playing again quickly. **Start** plays the game straight
away without adding it to the games list; only **Save** keeps it there. Every
board that reaches the TV (each round at its face-off, the five Fast Money
questions when Fast Money starts) is noted as played, on the phone and on the
host's account (table `host_played`, private to each host, merged on sign-in),
so it follows the host to any phone. Filling a new game, **Another board** and
the refresh buttons take boards the host has not played yet; once a pack has
none left, they take from the quarter played longest ago.

A new game has four rounds worth ×1, ×1, ×2 and ×3 (a round added after the fourth
is ×3). Each round has a Worth picker (×1 to ×3) in the round editor; a value picked by
hand is kept with its round slot. Rounds left on the default follow their place, so
removing one closes the gap. The arrows on the review screen and the Swap buttons
move a question to a different round; the value stays with the slot, not the
question.

The `games` table only has `name` and `rounds`, so the team names and strike
count are stored on the first round under `_game` when they sync, and taken
off again when they load (`host.js`).

The plan for automated turns (face-off, play or pass, strikes, steal, award)
is in [`docs/turn-flow-plan.md`](docs/turn-flow-plan.md).

## Fast Money

A bonus round after the winner card, on by default: once the winner card is up,
the last round's button reads **Fast Money** instead of Finish the game. The overview screen of New
game / Edit game has a **Fast Money** switch, the target (150 to 300, default
200), each player's clock (default 20 s and 25 s, tap to cycle) and five
questions, edited with the same round editor (no Worth). The settings ride on
`_game.fastMoney` with the team names. A tie asks which team plays.

Tapping **Fast Money** puts the Fast Money card on the TV straight away (after a
tie, once the host picks the team). Its sting plays, then `fm-questions.mp3` loops under the
card until the host taps **Play Fast Money**. The host's setup screen holds the BONUS
card with its facts, the help link, the host's line and the two optional name
boxes; names typed there show on the TV card as they are typed, without
replaying its entrance, and **Play Fast Money** moves on to Player 1.

- **Which boards suit it.** A board is marked for Fast Money by hand,
  with **Good for Fast Money** in /admin (the `fm` column of `public.boards`): boards most people answer in a word, such as a
  number, a time or a word that finishes the phrase. `fmGood()` in `game.js`
  reads the mark (cheeky and custom boards never pass), and
  `tools/validate-bank.js` warns when a marked board's top answer is under 30.
  A new game's five Fast Money questions are drawn from those, from
  different categories where it can; a pack with too few marked falls back to its
  strongest boards (top answer, then the top three). Those boards are kept out
  of the default rounds and the rounds' **Another board**. In the picker they
  carry a gold **FM** tag and a **Fast Money** chip shows only them; choosing a board for Fast Money opens on
  that chip.
- Two players from the team answer the same five questions. Their combined
  total wins at the target.
- **Read first.** Each turn opens with the clock stopped and everything dimmed
  except the question and **Start the timer**, so the host reads question 1
  before any time is lost.
- **The clock** sits in the middle under the board while the questions run, in
  the total's place (the total waits for the judging): the seconds in a disc,
  with a gold ring around it that runs down as the time goes (coral for the
  last five seconds, TIME! when it is out).
- **No typing while the clock runs.** The host taps **Next** (they said
  something), **Pass** (it comes back after question 5) and pause. For Player 2,
  **Repeat** sounds the double buzzer and shows TRY AGAIN on the TV when they say
  what Player 1 said.
- **Judging after the clock**, one question at a time: pick its number, type a
  keyword (required) or tap **No answer** (records "-" and picks Wrong), tap the
  matching answer or Wrong (under "Tap the answer or tap wrong"), then **Commit**.
  Until a keyword is typed only the question and the box are lit; once it is,
  the box stays editable and the answer list and Wrong light up in a gold glow, until one is tapped. The TV shows the typed text as it is
  typed and the points blinking "?", then counts them up. Player 1's answer is
  greyed out and cannot be picked on Player 2's turn. Player 1's column stays
  covered on the TV while Player 2 plays.
- Reaching the target ends it straight away: the title music plays (the host's
  buttons are locked meanwhile), then the ending loop, with confetti that does
  not stop. **Reveal next** shows the unjudged questions' top answers on the
  phone only; **Next** goes to the thank-you screen. Missing the target keeps the judging screen up, frozen (the 1–5 tabs
  still show each question), until **Fast Money Results** stamps
  FAST MONEY / RESULTS, each player's score and the total over the board to the "so close" trombone, then the ending loop.
- The thank-you card (scores and the Fast Money result) takes six seconds to
  come in, then **Finish the game** stops the music, sends the TV back to its QR
  screen and returns to the games list. Buzzer phones show "Fast Money: no buzzing" for the whole round.
- The phone sends the whole picture in every `fm` message, so a reloaded TV
  redraws it, and a reloaded phone resumes where it was, paused.

## Rooms, reloads and resuming

- The board shows its room code small in the top corner.
- A TV that is reloaded while a game is running comes back to the **same room** (it remembers
  the code for up to twelve hours, until the game ends or the lobby returns) and asks the host
  phone to re-send the board, so the open tiles, pot, turn and scores reappear.
- With no TV connected the host phone shows a red **CONNECT A TV** button in the top-left status spot (where "No TV on …" used to show), which opens the
  Connect-to-a-TV panel like the room-code button does; the panel no longer pops up on its own.
- Every move of a game in progress is also written onto its saved game (and to the host's
  account once signed in). The games list then shows **In progress** with **Resume** on that
  game, on this phone or another, for up to a month. Resume works with no TV: connect one
  afterwards (red button or the QR scanner) and it is handed the board for that game, even
  though it has a different room code. Stopping the game (hold) or finishing the last round
  ends it; Start from the editor on an in-progress game asks before starting over, and editing
  its rounds, teams or strikes drops the saved progress.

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

The looping background bed plays only on the board. The QR page, the title card and the round cards are without it. The title-card music is too dense to schedule live on a TV browser (hundreds of oscillators), so it is rendered once offline into a single buffer as soon as sound is unlocked and played as one source.

Everything is generated with Web Audio, so there are no audio files and nothing
to license. `audio.js` holds a looping D-minor vamp at 104bpm for the bed, three
rising bells for a right answer, a harsh low buzzer for a wrong one, a blaster trill (fast back-to-back pews)
for a buzz-in, and a chime
at the end of a round. The bed ducks while an effect plays.

Browsers refuse to play audio until someone interacts with the page, and a
message from the phone does not count. So the TV unlocks on its first press of
any kind — OK on the remote, a click, a tap — and the lobby says so. From then
on the game master's phone owns the switch: the top bar carries a speaker
button that mutes and unmutes the TV, greyed out until the TV reports it is
unlocked. Until then a (?) beside it explains, in a popup that a tap anywhere
else dismisses, that one press of OK on the TV remote turns the sound on.

Fast Money uses four files in `sfx/`: `fm-questions.mp3` under the clock,
`fm-judging.mp3` under the judging (`fm-drumroll.mp3` instead once the total is
within 50 of the target), and `fm-soclose.mp3` when the target is missed.
When a player's turn ends (all five answered, or TIME! after the klaxon), the
room applauds and cheers for about 3.5 seconds before the judging starts:
`cheer.mp3`, the studio audience, if it is there, otherwise the synthesised crowd. It plays again once Player 1's
answers are all judged, as Player 2 is called in. The same
cheer bursts in under the title music on its brass hit (the game's title card, the
winner screen and a Fast Money win), and under the ROUND WON music and the
thank-you card's. The
ending music after it is the winner screen's loop, `win.mp3` (without it, the
title groove rendered offline as a seamless loop).

The steal guess has its own music: `steal-bed.mp3` (a suspense bed with no
ticking clock) plays in place of the round's bed once the CHANCE TO STEAL card
is done, and `fm-drumroll.mp3` takes over while the host holds the steal answer
(or Wrong) waiting to be committed. Cancel goes back to the bed; the outcome
ends both.

The wrong-answer sound can be a file: put `wrong.mp3` in `sfx/` and it plays
instead of the synthesised buzzer. The right-answer chime and the bed stay synthesised —
the bed because it has to loop seamlessly for as long as a session runs.

## Custom questions

Off for now. `api/question.js` still works — it takes a typed question and asks
a model for the answers a hundred Filipinos would give, in the same shape as
the built-in bank — but the button is gone from the phone, since the endpoint
needs a paid `ANTHROPIC_API_KEY` and has no rate limit. To bring it back,
restore the Write your own section in `play.html` and set that variable in
Vercel.

## Realtime

Supabase Realtime broadcast, project `survey-family-game` in ap-southeast-2. No
tables and no rows are written — messages are ephemeral and only reach devices
on the same `survey-<CODE>` channel. The key in `game.js` is the publishable
key, which is meant to be public.

Messages, from the host's phone unless noted:

| Message | Carries |
| --- | --- |
| `hello` / `tv-here` | pairing handshake, and whether the TV's audio is unlocked; any phone sends `hello` when it connects or wakes |
| `audio` / `sound` | TV unlocked; host muting or unmuting the TV |
| `teams` | both team names and scores |
| `roundintro` | the card between rounds: number, value, teams on Round 1 |
| `start` | board size and round tag; the question is held back for the face-off |
| `question` | the question, when the host starts the round |
| `buzz` | a buzzer phone pressing; the TV lights the first one for 3 seconds, the host's phone shows it too |
| `turn` | which team is answering |
| `reveal` / `strike` | an opened tile with the board total; the X's to flash |
| `steal` | the other team's chance, shown once the X's fade |
| `stealsnd` | the steal guess's music (`mode`: `bed` while they think, `drum` while their answer waits to be committed, `off`) |
| `award` | the board total times the round's value, to one team (`cleared` for the big cheer) |
| `resume` | scores and turn put back after a reload |
| `sync` | the whole board as it should be now (after Undo): open tiles, total, turn, scores, steal music |
| `roundover` / `show` / `showall` | end of the round; quiet tile reveals after it |
| `winner` | the end of the game |
| `fm` | Fast Money: the move (`ev`: title, names, ready, clock, next, repeat, timeup, cheer, judge, type, commit, cover, won, lost, thanks, finish, restore) and the whole board as it should be now (`s`) |
| `lobby` | back to the QR screen |

## Answer matching

Guesses are matched loosely so spelling and Taglish variants still count:

- diacritics and punctuation stripped
- common Tagalog verb affixes removed, so `nagsisindi`, `magsindi` and
  `kandila` all reach the same tile
- per-answer alias lists: `nanonood ng TV` should reach the Netflix answer
- English plurals stemmed too, so `trees` reaches `tree`
- edit distance of 1 on longer words, for typos
- filler words (`ako`, `may`, `lang`, `yung`) ignored, so two answers that only
  share a filler are not confused for each other

Matches are scored rather than first-wins, so a guess lands on the closest tile
rather than whichever one sits higher on the board. `node -e` over `game.js`
and `bestMatch` is enough to check a new board for tiles that steal each
other's guesses.

Each question carries `q` (the text), `c` (its category, from `CATEGORIES`),
`adult: true` on the cheeky ones, and `answers`. Each answer carries `t` (board
text), `p` (points) and `a` (aliases). When a
fair answer gets rejected, the fix is almost always another alias.

**Every tile carries English aliases**, whatever language the board is written
in. Filipinos answer in English as readily as in Tagalog, and English is the
baseline for any other culture pack added later. A new board is not finished
until someone could clear it answering only in English.

An alias belongs to one tile per board. When the same word fits two tiles —
`fan` for both the electric fan and the hand fan — it goes on the one players
mean and comes off the other, so a guess is never routed somewhere surprising.

## Counting sign-ups and games

Sign-ups are Supabase Auth users. Games played are counted in `public.plays`:
`Host.countPlay()` adds one anonymous row when a host starts a saved game
(`kind` = `game`, with its round count). A row holds only the time, the kind,
the rounds and whether the host was signed in. The app may insert rows but never read them (RLS has no
select policy). The project owner reads them in the Supabase dashboard, or
through `public.stats_daily`: new hosts and games played for each of the last
30 days. The privacy page says what is counted.

`/admin` (`admin.html`, routed in `vercel.json`) shows them to the owner. Sign
in once, on the host page or on `/admin` itself, and it opens: the session is
shared by every page on the site. The page asks the database, never itself:
`admin_check()` says whether the signed-in account is the owner (the address
lives in `private.admin`, not in the page) and `admin_stats()` returns the
numbers only to that account. Both are refused to visitors who aren't signed in.

### Editing boards from /admin

The **Boards** tab lists every board in a pack, with a search over questions
and answers and filters for Fast Money and edited boards. A board opens in the
host phone's round editor, plus a Fast Money checkbox and, on each answer, a
list button that opens its aliases: add (commas add several at once), tap one
to edit it, × to remove it. Save refuses an alias that sits on two answers or
that the matcher would send to a different answer, the same rules as
`tools/validate-bank.js`.

### Where the boards live

Every board is a row in `public.boards` (pack, order, question, category,
cheeky and Fast Money marks, answers with points and aliases). It is the one
source: host phones load their pack from it, and /admin edits it. Anyone may
read the table; only `admin_save_board()` writes it, and it checks
`private.is_admin()` and that the points add to 100.

`loadBank()` in `game.js` loads a pack from the database each time the host
page opens and keeps the copy on the phone. If the database is slow (over 4
seconds) or out of reach, the phone plays its saved copy; a phone with no copy
and no connection can't load a pack (it couldn't reach the TV either, since
pairing runs through Supabase too). Signing in, and opening a game to edit,
ask the database whether the pack changed and reload it if so, so **Another
board** and **Browse questions** always offer the latest boards. Games already
made keep the boards they were saved with.

There are no pack files: the database is the only copy, so a board changed by
mistake can't be restored from the repo. `tools/validate-bank.js` runs the
game's matcher over every board in the database and reports aliases that sit
on two answers, points that don't add to 100, and so on.

## Deploying

Static files, no build step. Vercel detects no framework; leave the build and
output settings empty.

## Categories

Questions are grouped into Everyday, Food, Family, Culture, Out & about, Work,
Money and Cheeky. The browser on the phone filters by category, searches the
text, and marks what has already been played so a session does not repeat
itself. Random picks prefer unplayed questions too.

Category ids and labels are English on purpose. The questions are Taglish
because this is the Filipino pack; the categories are the shell, and a Korean
or Indian pack drops into the same ones without renaming anything. Only
`CATEGORIES` in `game.js` needs translating if a pack ever wants local
labels.

Nine questions carry `adult: true` — fine at a party, wrong in a classroom.
Hide the cheeky ones in the browser filters them out.

## Still to build

- Players joining on their own phones and taking turns, instead of one master
  typing for everyone
- Questions generated on the fly rather than picked from the bank
- A simultaneous mode where everyone answers at once against a timer, instead
  of one master typing for the room
