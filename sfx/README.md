# Sound effects

`wrong.mp3` is the wrong answer buzzer: one harsh electric buzz of about a
second, played with the strike X's. Keep a replacement under about two
seconds, or it runs past the strike. Without it, a synthesised buzzer plays.

`correct.mp3` is the right-answer chime: two notes going up on a struck metal
bar, in a soft reverb. `tools/make-chime.py` builds it; run that and convert
the .wav to mp3 to change it. Without the file, a synthesised ding plays.

`intro.mp3` is the opening title music (about nine seconds). Its brass hit
lands at 3.58 s, and `ANIM.GAMEHIT` in `game.js` is set to match. If you swap
the file, measure the new hit and change `GAMEHIT` too.

`round.mp3` is the round card sting (four seconds, in the same style as the
title music). It starts on its first brass hit, as the round name stamps in.

`win.mp3` is the winner screen's music: eight bars at 100 bpm (19.185 s) that
loop with no gap until the screen changes. If you replace it, keep it an exact
number of bars and update `WIN_LEN` in `audio.js`. Without it, the winner
screen plays the old one-off fanfare.

`won.mp3` plays on the ROUND WON card: the title music from its brass hit,
4.4 s, to cover the card and the points counting into the score.

`steal.mp3` plays on CHANCE TO STEAL: the first 3 s of a band riff with the
crowd, the same length as the card. After it, `steal-bed.mp3` loops under the
steal guess (a suspense bed with the ticking taken out), and `fm-drumroll.mp3`
loops while the steal answer waits to be committed.

Fast Money's loops and its miss sound live here too: `fm-questions.mp3` under
the clock, `fm-judging.mp3` under the judging, `fm-drumroll.mp3` once the
total is within 50 of the target, and `fm-soclose.mp3` when the target is
missed. `fm-cheer.mp3` (optional) is the applause and cheers when a turn
ends, before the judging; without it, the synthesised crowd plays. Its ending
loop is `win.mp3`.
