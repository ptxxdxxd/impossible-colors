# Impossible Colors

A single web page of colour swatches named after colours the eye can be tricked into seeing, with an afterimage test that produces some of them for real.

![The All Colors page](docs/swatches.png)

## Try it

Download or clone the repository and open `index.html` in a browser. There is no build step and nothing to install.

## What's in it

The swatches fall into seven categories. Opening one shows it full screen with a note on what the name refers to and how the swatch falls short of it.

- **Stygian, Self-Luminous, Hyperbolic.** These are chimerical colours: afterimages that look darker than black, brighter than white, or more saturated than any light. A gradient cannot show them. The Afterimage tab can.
- **Opponent.** Reddish green, bluish yellow and similar pairs that opponent vision says cannot be seen together. Thin spinning stripes of the pair blend into a dull mix on a screen. The reported sightings used images held still on the retina ([Crane and Piantanida, 1983](https://doi.org/10.1126/science.221.4615.1078)).
- **Mathematical, Composite, Pastel.** Gradients with invented names. No such class of colour exists.

Favourites are kept in the browser's local storage.

## The afterimage test

![The afterimage test while counting down](docs/afterimage.png)

Pick a colour and an effect, press Start and stare at the grey dot for 30 seconds while a disc of the opposite colour sits around it. When the disc disappears, keep looking at the dot: for a few seconds the afterimage fills the disc's place. Against black it is the stygian version of the colour you picked, against white the self-luminous one, and against the colour itself the hyperbolic one.

Staring at a colour tires the cones most sensitive to it. When the disc goes, those cones respond less than the others, which produces a signal no light on the screen could produce on its own.

## Limitations

- Only the afterimage test shows a chimerical colour. Every swatch is an ordinary CSS gradient.
- How strong the afterimage is depends on the screen, the room light and the person. Some people see little.
- The adapting colours are plain RGB complements (cyan for red, and so on), not colours matched to cone responses.
- Copying a name needs clipboard permission. Opened as a local file, some browsers refuse it and the button says "Blocked".
- The tests run in Chromium only. Firefox and Safari are untested.

## Development

```sh
npm ci
npm run lint
npx playwright install chromium
npm test
```

## License

MIT. See [LICENSE](LICENSE).

<!-- signature:start -->
```text
   .-------.
  /         \
 |  ()   ()  |
 |     ^     |
  \  |||||  /
   '-.___.-'
    PTisDEV
```
<!-- signature:end -->
