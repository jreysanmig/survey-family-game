# Plan: automated turns, with the host in charge

How a round moves from face-off to points on the scoreboard, run from the
host's phone. The game moves itself forward. The host can always step in,
undo, or overrule it.

Nothing here is built yet. This is the plan for the next pass.

## The idea in one line

The host's phone runs a small **state machine**. Each thing the host does (types
an answer, taps a team, taps Play or Pass) is an *event*. The machine works out
the next state and tells the TV what to show. Before every move it saves a
snapshot, so **Undo** always works and the host never gets stuck.

The TV stays dumb, as it is now: it is only told what to show. Buzzer phones
are optional. Every step that uses a buzz also has a "tap the team" button on
the host's phone.

## States

```
ROUND_INTRO ─► FACE_OFF ─► FACE_OFF_REPLY ─► PLAY_OR_PASS ─► PLAYING ─┬─► BOARD_CLEARED ─┐
                  ▲               │                                   │                  │
                  └── both missed ┘                                   └─► STEAL ─────────┤
                                                                                         ▼
                                                                     AWARD ─► REVEAL_REST ─► NEXT
```

| State | Who is answering | What the host's phone shows |
| --- | --- | --- |
| `ROUND_INTRO` | nobody | The round card is on the TV. One button: **Start face-off**. |
| `FACE_OFF` | the first to buzz | "Who buzzed first?" with both team names as big buttons. A buzz from a phone picks one for you, and you can still change it. Then the answer box. |
| `FACE_OFF_REPLY` | the other team's player | The answer box, labelled with the other team's name. |
| `PLAY_OR_PASS` | the face-off winner decides | Two big buttons: **[Team] plays** and **[Other team] plays**. |
| `PLAYING` | the playing team | The answer box, the strikes, the pot, and a "now answering" chip. |
| `STEAL` | the other team, one answer | A red STEAL banner and the answer box. It takes one answer only. |
| `AWARD` | nobody | "Pot of 130 goes to Team Tita". **Confirm**, or **Give it to Team Lolo**. It confirms itself after 4 seconds. |
| `REVEAL_REST` | nobody | The eye buttons we have now, and **Reveal all**. Then **Next round**. |

## What happens at each step

### Face-off

1. **Who answers first.** If a buzzer phone buzzes, that team is picked and the
   host's screen lights it up. With no phones, the host taps the team that
   called out first. Either way the host can change it before typing.
2. **First answer.**
   - It is the **top answer** on the board: that team wins the face-off at once.
   - It is **on the board, but not the top one**: the tile opens, its points go
     into the pot, and the other team gets one reply (`FACE_OFF_REPLY`).
   - It is **not on the board**: a single ✕ shows on the TV, but it does **not**
     count towards the round's strikes. The other team replies.
3. **The reply.**
   - The team with the **higher-ranked answer** wins. Rank is the tile's place
     on the board (best first), which is already the order we store answers in.
   - If the reply misses but the first answer was on the board, the first team wins.
   - If **both miss**, the face-off starts again with the next pair of players.
     The host sees "Both missed. Go again." and the buzzers reopen.
4. Tiles opened during the face-off **stay open and their points stay in the
   pot**, multiplied by the round's value, as they are on the show.

### Play or pass

The winner chooses. The host taps the choice. Whichever team ends up playing
becomes `playingTeam`, and the other team becomes `stealTeam`.

### Playing the board

- A right answer opens the tile and adds `points × round value` to the pot.
- A wrong answer, or one that is already on the board, is a strike. This is
  the current logic.
- **When the strikes reach the game's limit** (2–5, set in the wizard), the
  game moves to `STEAL` by itself. The current "round over" moment becomes
  the start of the steal.
- **If the board is cleared**, the game skips the steal and goes to `AWARD`
  with the playing team.
- **Turn order.** If buzzer phones joined with names, the "now answering" chip
  goes round that team's players in order. The host can tap the chip to skip
  someone. With no named phones, it just shows the team's name.

### Steal

- The other team gets **one** answer. The answer box takes one submission, then
  locks.
- **The answer matches a tile that is still hidden:** the steal works. The tile
  opens and the whole pot goes to the stealing team.
- **It misses:** the steal fails, and the whole pot goes to the team that was
  playing.
- The steal answer's own points are **not** added to the pot, as your rules doc
  says. This can be a game setting later if you want it the other way.

### Award

- `teamScore[winner] += pot`. The TV pot flies to that team's score box and
  counts up. This is the only time a team's score changes.
- The game then moves to `REVEAL_REST`, which is how the round ends now: eye
  buttons for each hidden tile, and Reveal all.
- After the last round, the TV shows the winner card. If the scores are tied,
  the host gets a **Tie-breaker** button: one question, a single face-off, and
  the top answer wins.

## Host control and overrides

Every automatic step can be undone or overruled. The rule: **the machine
suggests and the host decides.** Nothing that can't be undone happens without
a visible confirm.

| Override | Where it lives | What it does |
| --- | --- | --- |
| **Undo** | always in the top bar while a round is live | Goes back to the snapshot before the last action, on the phone and the TV. It can be pressed again. |
| **That one was right** | after a strike (exists today) | Opens the tile, takes the strike back, and learns the wording. If that strike started the steal, the round goes back to `PLAYING`. |
| **Change who buzzed** | face-off | Swaps the team answering first. |
| **Pick the face-off winner** | face-off | Skips the comparison when the room settled it out loud. |
| **Switch playing team** | playing | For a wrong Play/Pass tap. Strikes so far stay. |
| **Add / remove a strike** | the strike counter | Tap to adjust by hand, for answers shouted out of turn. |
| **Steal: right / wrong** | steal | Overrules the matcher's verdict on the steal answer. |
| **Give the pot to the other team** | award | Flips the award before it is confirmed. After that, use Undo. |
| **Edit scores** | long-press a team's score | Set a team's total directly. This is kept in the round log. |
| **End round now** | menu | Jumps to `AWARD` and asks who gets the pot. |

The award confirms itself after 4 seconds so the game keeps moving. Tapping
anywhere on the award card stops that countdown.

## How it is built

### 1. A pure state module: `flow.js` (new)

```js
// state is plain JSON, so it is easy to save, undo and test
state = {
  phase: 'FACE_OFF',
  round: 0, mult: 1, strikeCap: 3,
  teams: ['Team Tita', 'Team Lolo'], scores: [0, 0],
  faceoff: { first: null, firstRank: null, replyRank: null },
  playingTeam: null, stealTeam: null,
  revealed: [], strikes: 0, pot: 0,
  turn: { team: null, playerIx: 0 },
  log: []          // every decision, for the end-of-game recap and for debugging
};

next(state, event, board) -> { state, effects }
```

- Events: `BUZZ`, `PICK_FIRST`, `ANSWER`, `PLAY`, `PASS`, `OVERRIDE_*`,
  `CONFIRM_AWARD`, `UNDO`.
- `effects` is the list of messages to send to the TV (`reveal`, `strike`,
  `phase`, `award`, `teams`). The page sends them. `flow.js` never touches the
  page or the network.
- It is pure, so we can test it with `node`, using the same kind of check the
  README already describes for the matcher.

### 2. `play.html` becomes a thin shell around it

- The submit, strike, override and clock code we have now starts calling
  `dispatch(event)` instead of changing `strikes`/`score` directly.
- `dispatch` does three things: push a snapshot onto the undo stack, run
  `next()`, then send the effects and repaint.
- One `paint(state)` function draws the host screen for each phase. That
  replaces the scattered `hidden = true/false` toggles.
- The state is saved to `localStorage` per room after every dispatch. If the
  host's phone reloads or the browser is closed mid-round, the game picks up
  where it was.

### 3. New messages to the TV

| Message | Carries | The TV shows |
| --- | --- | --- |
| `phase` | phase, active team, strikes, pot | A FACE-OFF / STEAL! banner, and the active team's pill glows |
| `turn` | team, player name | A "now answering" pill under the question |
| `award` | team, points, both scores | The pot flies to that team's box and the score counts up |
| `teams` (exists) | names and scores | Now carries real scores |
| `undo` | the whole board snapshot | Redraws the tiles, strikes, pot and scores from the snapshot, with no sound |

### 4. Buzzer phones

- During the face-off, buzzers open **one per team**. The first buzz locks
  both teams out, as it does now.
- They stay closed at every other stage, so a stray tap does nothing.
- While its team is stealing, a phone shows "STEAL — agree on one answer".
  While its team is playing, it shows "Your turn" or "[name]'s turn".

## Order of work

1. `flow.js` with tests for every row of the rules doc: the face-off cases,
   play/pass, strikes reaching the limit, a steal that works, a steal that
   fails, a cleared board, and the 1×/2×/3× pot maths (the rules-doc example:
   (30+20+15)×2 = 130).
2. Wire `play.html` to `dispatch()`, with Undo and the saved state. No new
   screens yet, so nothing visible changes except Undo.
3. The face-off and Play/Pass screens on the host's phone.
4. The steal and the award, with the TV's `phase` and `award` animations.
5. Overrides beyond Undo, the tie-breaker, and the end-of-game winner card.
6. Buzzer phone states for each stage.

Fast Money is not in this plan. It fits the same machine as its own set of
phases, once the main game is solid.
