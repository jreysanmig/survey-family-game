# Sound effects

Drop `wrong.mp3` here and the game plays it instead of the synthesised
chiptune. Keep it under about two seconds, or it runs past the tile flip.

The right-answer sound is synthesised in `audio.js` on purpose, so there is no
`correct.mp3`. To switch it to a file, add the path back to `CLIPS` in
`audio.js`.

`intro.mp3` is the opening title music (about nine seconds). Its brass hit
lands at 3.58 s, and `ANIM.GAMEHIT` in `game.js` is set to match. If you swap
the file, measure the new hit and change `GAMEHIT` too.

`round.mp3` is the round card sting (four seconds, in the same style as the
title music). It starts on its first brass hit, as the round name stamps in.
