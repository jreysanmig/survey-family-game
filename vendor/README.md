# vendor

Third-party code kept in the repo rather than pulled from a CDN, so the phone
page works on a venue's patchy wifi and does not depend on a URL staying put.

- `jsqr.min.js` — jsQR 1.4.0 (Apache-2.0), minified. Reads a QR code out of a
  camera frame. Loaded only when the game master taps Scan, never on page load.
  Source: https://github.com/cozmo/jsQR
