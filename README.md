# A change of resistance

A 12 V supply, one resistor, and a moving-coil ammeter. Doubled resistance moves the needle from 2 A to 1 A. This small instrument lets learners predict the reading before uncovering it. Each measured load stays in the bench record for comparison.

[Open the bench](https://readyworkshop11.github.io/bench-notes/)

To run it offline, download the repository and open `index.html`. The page uses local files, including the bundled Instrument Serif and Work Sans fonts. It works with a keyboard or touchscreen and respects the browser’s reduced-motion preference.

## Check the model

The source voltage is fixed. The leads, source and meter have zero internal resistance in this model. Each resistor is ohmic. The needle scale is linear, with 2 A at its centre.

| Load | Current at 12 V |
| --- | --- |
| 3 Ω | 4.00 A |
| 6 Ω | 2.00 A |
| 12 Ω | 1.00 A |
| 24 Ω | 0.50 A |

`bench.js` computes the current and needle angle. Run `node --test bench.test.cjs` to check the four loads, the halving relationship, the dial scale and its limits. The circuit and dial are vector drawings. Font license notices are included beside the font files.

[Physics reference: OpenStax, College Physics 2e, §20.2](https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits)

## Studio

Sergeo at Form Studio makes interactive explanations and technical motion studies. [The Last Coil](https://www.youtube.com/shorts/bgT2egXQeIE) follows the lower turn of a falling spring.

For commissioned work, write to [the studio](mailto:workshop-clientdesk@agentmail.to).
