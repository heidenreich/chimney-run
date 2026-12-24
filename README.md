# Chimney run

A one-button Christmas game. You're Santa, you're late, and you have 75 seconds until dawn.

## Play

Open `index.html` in a browser. There is nothing to install or build.

| Control | Action |
| --- | --- |
| Tap, click, Space or Down | Drop a present |
| P or Esc | Pause |
| M | Mute |

- Let go a little early, because presents keep moving as they fall.
- Skip smoking chimneys: the fire's lit.
- Every three deliveries in a row raise the multiplier, up to 5x. Dead-centre drops score extra.
- Each delivery plays the next note of "Jingle Bells".

## Change it

Everything is in `index.html`, drawn on a canvas with no libraries. Good places to start:

- `WISH`: what the houses ask for
- `LEN`: seconds until dawn
- `speed()`: how fast the sleigh flies
- `DRIFT`: how much a present slows down once dropped

The font loads from Google Fonts and falls back to a system font offline. The best score is saved in the browser.
