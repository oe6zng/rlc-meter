# Smartphone RLC Meter

[Deutsche Fassung](README.md)

> **⚠ NEVER measure components that are under voltage. Discharge capacitors before measuring.**
>
> The measuring bridge has no protection. Any external voltage at the probe tips goes straight to the headphone output and the microphone input of your device and can destroy it. Measure only parts that are removed from the circuit or free of voltage, never on mains-powered equipment.

<!--
  Product picture: upload a photo as bilder/rlc-meter.jpg to this repository
  and it appears here on the front page. Different file name: change the line below.
-->
![Smartphone RLC meter: measuring bridge on the headset connector, app in the browser](bilder/rlc-meter.jpg)

## What this is

**This is not a finished product.** It is an example of what is possible today: with limited know-how, with AI as a tool and with the technology inside every current smartphone, the simplest means give an astonishing result. Four parts worth a few cents and a single HTML file make an instrument for resistance, capacitance and inductance.

If you build it, you get an experiment, not a verified instrument. There are no accuracy figures yet, and not every device is suitable (see "Limits" and "State of testing").

The RLC meter runs in the browser of a smartphone or notebook and measures through the headset connector: the two headphone outputs drive a small passive bridge, and the single microphone input measures. No stereo input is needed.

**Open the app:** <https://rccw.codeberg.page/rlc-meter/rlc-meter.html>

The app's user interface is in German. Status: app Rev AB.

## What you need

- an Android smartphone or a notebook with a current Chrome
- a headset connector: 3.5 mm jack (four-pole, CTIA) or a USB-C adapter with microphone input, e.g. Samsung EE-UC10J
- the measuring bridge: four resistors and one capacitor (see below)

## Installation

### In the browser

Open the address above and allow microphone access. Nothing else is needed.

### As an app on the device, also without network

1. Open the page once with an internet connection.
2. Expand "Einrichtung und Diagnose". It must say "Offline-Nutzung: bereit".
3. In the browser menu choose "Add to Home screen" or "Install app".

After that the RLC meter starts from the home screen, even in flight mode. With a network it fetches the current version by itself. Calibration, settings and log stay on the device.

### Your own copy on a PC or notebook

The browser releases the microphone only over HTTPS or on `localhost`. Double-clicking the HTML file is therefore not enough.

1. Download this repository as a ZIP and unpack it (or `git clone`).
2. Start a small web server in the unpacked folder, e.g. with Python:

   ```
   python3 -m http.server 8000
   ```

3. Open in the browser: <http://localhost:8000/rlc-meter.html>

For offline use these files must be in the same folder: `rlc-meter.html`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`.

A smartphone reaches your own copy only over HTTPS, that is, from web space with a certificate (Codeberg Pages or your own server).

## Measuring principle

```
L (tip)     ── Rref ────┐
                        N ── C1 ── R1 ──┬── MIC (sleeve)
R (ring 1)  ── DUT ─────┘               R2
                                        │
GND (ring 2) ───────────────────────────┘
```

1. The same sine tone is played alternately on L only and on R only. The silent output stays at 0 V with low impedance and forms the return path.
2. Node N carries the voltages U1 (L active) and U2 (R active), one after the other.
3. Their complex ratio gives the impedance: `Z = Rref · U1 / U2`.

Microphone gain, input load, frequency response and audio latency are the same in U1 and U2 and cancel. The app finds the position of the two segments in the recorded signal by itself.

## Measuring bridge

| Part | Value | Purpose |
| --- | --- | --- |
| Rref | 105 Ω (2 × 210 Ω in parallel), 0.1 % | reference |
| Rref extension | 10 kΩ in series, bridged by a switch | second range: 10.105 kΩ |
| C1 | 1 µF, non-polarised | keeps the microphone bias voltage away from the device under test |
| R1 | 47 kΩ | divider to the microphone input |
| R2 | 5.1 kΩ | divider, also the load for headset detection |

Each reference value covers roughly Rref/100 to Rref·100. The smallest build has no switch and only the 105 Ω.

R2 makes the device recognise the bridge as a headset with microphone. Once it is recognised, about 1 to 2 V DC appear across R2.

## Operation

1. Turn the media volume up. Switch off Dolby Atmos, the equalizer and Adapt Sound. On a notebook, switch off the audio driver's sound enhancements, microphone boost and noise suppression.
2. Tap "Start" and allow microphone access.
3. The first time on a device: leave the tips open and tap "Einrichtung prüfen" under "Einrichtung und Diagnose". The app finds the level, checks linearity, full duplex and bandwidth and tells you what does not fit.
4. Choose the frequency (100 Hz to 10 kHz) and the reference that matches the switch.
5. Calibrate: "Automatischer Abgleich", or one by one: tips open → "Offen", tips shorted → "Kurzschluss", known resistor → "Last".
6. Grip the part and read the main value, magnitude, phase, Rs or Rp, Xs or Xp, Q and D.

The calibration is stored in the browser. Changing the volume does not invalidate it; a different cable or adapter does.

The line "Streuung von Zyklus zu Zyklus" under "Einrichtung und Diagnose" shows how many digits of the display stand still.

### When a device does not cooperate

Many sound cards process the signal for telephony: noise suppression, automatic gain, muted outputs. "Einrichtung und Diagnose" offers these remedies:

- "Burst" instead of "Dauerton" (continuous tone), and longer measuring cycles
- "Ruhekanal wach halten": two quiet auxiliary tones keep output and input open
- "Dauerton-Versuch": shows whether the device suppresses single tones
- "Stummen Ausgang messen": internal resistance of the silent output
- "Bericht kopieren": all findings as text, for feedback

### Log

- "Messwert speichern" stores the current value with a label.
- "Serie ×10" takes ten independent measurements and shows mean, spread and deviation from the nominal value.
- "CSV exportieren" writes all entries to a file (semicolon separated, decimal comma).

## Measuring ranges

Which frequency and which reference suit which component value (labels in German: Kondensatoren = capacitors, Spulen = inductors, Widerstände = resistors):

![Best frequency and best reference for each component value](bilder/rlc_frequenzwahl.png)

How to read it: find the component value at the bottom, go straight up and choose the row with the solid bar. Solid means the reactance or resistance lies between one tenth and ten times the reference. Pale means still usable, up to a factor of 100. The bars follow from this rule of thumb; they are not measured accuracy limits.

## Limits

- No protection against external voltage (see the warning at the top).
- Frequencies: 100 Hz, 300 Hz, 1 kHz, 3 kHz, 10 kHz.
- Below about 1 Ω, contact and lead resistance dominate the result.
- Small capacitances: practical from about 100 pF; below that, stray capacitance interferes.
- Android resets the volume by itself after some time (hearing protection). The measurement stays correct, the level drops.
- A long cable couples capacitively onto the microphone wire. Calibration compensates for it, but it costs resolution. Keep it short.
- Accuracy figures are not available yet.

## State of testing

- Good measurements on a Samsung S8 (headphone jack) and on notebooks from Medion and HP (headset jack), each with Chrome. With parts near the reference value the display is very steady.
- USB-C headsets with microphone and earpieces cut off, as a cheap connection: failed with three headsets so far.
- The diagnostic functions (setup check, burst, auxiliary tones, continuous-tone test) and offline use have been simulated or checked in a desktop browser, but hardly tried on real devices yet.
- The KiCad files are generated and checked for their connections, but not yet reworked in KiCad.
- The test adapter for automatic validation is designed, not built.

Feedback with the text from "Bericht kopieren" is welcome.

## Files

| File | Content |
| --- | --- |
| `rlc-meter.html` | the app, a single file without dependencies |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | offline use and installation as an app |
| `index.html` | start page of the project on Codeberg Pages |
| `bilder/rlc-meter.jpg` | product picture for this page |
| `bilder/rlc_frequenzwahl.png` | overview of the measuring ranges |
| `rlc_bruecke_105_10k.kicad_sch`, `…_schaltplan.pdf` | schematic of the measuring bridge |
| `rlc_bruecke_schnittplatine_12x3.kicad_pcb`, `…_schnittplan.pdf` | knife-cut board, 12 × 3 mm |
| `rlc_bruecke_trapez_13x7x5.kicad_pcb`, `…_schnittplan.pdf` | knife-cut board in trapezoid shape, without switch |
| `rlc_versuchsplatine_6x7.kicad_pcb`, `…_layout.pdf` | build on perfboard |
| `rlc_pruefadapter_revB.kicad_sch`, `rlc_pruefadapter_revB/` | test adapter: schematic and firmware (ESP32) |

## Related work

- M. Klaper, H. Mathis: "2-Pound RLC Meter", Elektor, June 2008. A sound card with two inputs.
- Y. Ren: "Smartphone acoustic impedance sensing based on additive sum mixing technique", M.S. thesis, University of Illinois at Urbana-Champaign, 2015, <https://hdl.handle.net/2142/89151>. The same passive network, but both outputs driven at once with two frequencies.
- H. Jiang, A. Sun, A. G. Venkatesh, D. A. Hall: "An Audio Jack-Based Electrochemical Impedance Spectroscopy Sensor for Point-of-Care Diagnostics", IEEE Sensors Journal 17(3), 589–597, 2017, doi:10.1109/JSEN.2016.2634530. Ratio to reference impedances through one microphone input, using an active circuit with a multiplexer.

- V. Yukhlin: Android app "LCR Meter" / "LCR Meter Pro" (package `ru.yukhlin.lcrmeterdemo`, version 1.4 of 30 March 2018, no longer in the Play Store). A home-made measuring cable with the same basic circuit: 1 kΩ reference on the left channel, device under test on the right, common node through 0.1 µF to the microphone input, 5.6 kΩ from microphone to ground, plus two protection diodes. How the app drives the two channels is not documented.

So the circuit is not new. Here, reference and device under test are exchanged by changing which stereo channel drives the network; the network stays purely passive. Whether Yukhlin's app does the same is open. What this project adds is an open browser app that needs no installation, together with diagnostics for the quirks of audio paths.

## How it came about

Circuit, app and documents were developed in dialogue with an AI assistant (Claude). The idea, the builds and the measurements on the devices come from the club.

## Licence

To be decided.
