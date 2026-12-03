# HSPICE Analog Circuit Labs

**Tzu-Yun (Sarah) Chiu** · Electronic Circuits Lab I–II, National Taipei University · Fall 2024 – Spring 2025

Fifteen weekly HSPICE simulation labs. Over the spring semester the circuits build on each other: a differential pair becomes a two-stage op-amp, the op-amp gets a constant-gm bias source, and the op-amp and bias source are then used inside a bandgap reference.

## Highlights

### 1. Two-stage op-amp with Miller compensation

| Result | Value |
| --- | --- |
| Open-loop DC gain | ≈ 61 dB (first stage 32.7 dB + second stage 28 dB) |
| CMRR | 65 dB |
| PSRR | 64 dB |
| Phase margin as a unity-gain buffer | ≈ 0° without compensation, ≈ 45° with a Miller capacitor |
| Full-power bandwidth (unity gain) | 50 MHz at 0.89 Vpp |
| Bias from constant-gm source | I<sub>REF</sub> ≈ 33.3 µA (g<sub>m</sub> = 1 mS), all transistors in saturation |

Connected as a unity-gain buffer, the uncompensated amplifier oscillates (yellow). Adding the Miller capacitor moves the dominant pole from about 50 kHz down to about 10 Hz, and the output settles (blue).

![Unity-gain buffer step response with and without Miller compensation](figures/opamp-buffer-transient.png)

![Open-loop gain and phase with and without Miller compensation](figures/opamp-miller-bode.png)

### 2. Bandgap reference

Built from the op-amp and current source of the previous weeks. A PTAT term (ΔV<sub>BE</sub> scaled by the resistor ratio) is balanced against the CTAT V<sub>BE</sub> so the two temperature slopes cancel.

| Check | Result |
| --- | --- |
| Temperature, 0 °C to 100 °C | 12 mV variation (1.392 V to 1.404 V) |
| Supply sweep of 360 mV | about 60 mV change at the output |
| Process corners TT / SS / FF | widest gap about 25 mV, roughly 1 % of the output |

![Bandgap output versus temperature](figures/bandgap-vs-temperature.png)

![Bandgap output versus temperature in the TT, SS and FF corners](figures/bandgap-process-corners.png)

### 3. Stability and feedback

Phase margin against compensation capacitance:

| C<sub>CM</sub> | Phase margin |
| --- | --- |
| 100 fF | ≈ 20° |
| 1 pF | ≈ 50° |
| 10 pF | ≈ 70° |

In a two-stage amplifier tuned to five phase margins, the transient response went from sustained oscillation at 0°, to slowly decaying ringing at 30°, overshoot that settled within a few cycles at 45°, small overshoot at 60°, and a smooth monotonic step at 90°. A Miller capacitor between the stages raised the phase margin from about 30° to about 60°.

### 4. Current mirrors and biasing

| Channel length | Output resistance r<sub>o</sub> |
| --- | --- |
| 0.18 µm | ≈ 10 kΩ |
| 0.36 µm | ≈ 20 kΩ |
| 0.9 µm | ≈ 67 kΩ |
| 1.8 µm | ≈ 125 kΩ |
| 3.6 µm | ≈ 250 kΩ |

The cascode current mirror holds a flat 90 µA once V<sub>out</sub> is above about 0.6 V. In the cascode amplifier lab, constant-gm biasing kept the gain at 38 dB while the input device was scaled from ×1 to ×100. Bandwidth fell from 150 kHz to 40 kHz as the device grew, and adding a current sink held it near 150 kHz.

### 5. D flip-flop frequency dividers

Divide-by-2, 4, 8 and 16 chains, working from 10 kHz up to a few tens of MHz. Rise time was about 10 ns and fall time about 20 ns.

![Divide-by-16 chain: clock and four divided outputs](figures/frequency-divider-waveforms.png)

## All labs

| Semester | Week | Topic | What was simulated |
| --- | --- | --- | --- |
| Fall 2024 | 8 | Diode and RC circuits | Diode forward, reverse and breakdown I–V; half-wave rectifier (diode drop close to 0.7 V); RC rise/fall time and frequency response |
| Spring 2025 | 1 | Common-source amplifier | Operating point; effect of R<sub>D</sub>, C<sub>L</sub> and W/L; .tran and .ac frequency response |
| Spring 2025 | 2 | Single-transistor amplifier | DC gain versus R<sub>L</sub> and W/L; gate resistance; gain and phase from 100 Hz to 1 GHz |
| Spring 2025 | 3 | Current source and current mirror | Channel-length modulation, mirror ratio and compliance, cascode mirror |
| Spring 2025 | 4 | Differential amplifier | Resistor and PMOS loads (gain 55.5); CMRR 44.41 dB |
| Spring 2025 | 5 | Differential amplifier with tail current source | Tail source matches 50 µA reference (50.36 µA); ICMR from 993 mV; differential gain 84.7 |
| Spring 2025 | 6 | Poles and zeros | Cascaded RC filters (−20/−40/−60 dB/dec); CS pole ≈ 100 MHz with 1 pF load; CD pole 102 MHz simulated vs 106 MHz calculated |
| Spring 2025 | 8 | Phase response and feedback | High-pass phase, op-amp phase, resistive feedback, phase margin versus C<sub>CM</sub> |
| Spring 2025 | 9 | Two-stage op-amp | DC gain, ICMR, CMRR, PSRR, unity-gain buffer, Miller compensation |
| Spring 2025 | 10 | Slew rate | Slew rate, full-power bandwidth, effect of capacitive load and input amplitude |
| Spring 2025 | 11 | Constant-gm current source | Supply sensitivity and ripple; biasing the op-amp |
| Spring 2025 | 12 | Bandgap reference | PTAT/CTAT balance, temperature, supply and process corners |
| Spring 2025 | 13 | Frequency dividers | D flip-flop ÷2, ÷4, ÷8, ÷16 and speed limits |
| Spring 2025 | 14 | Cascode amplifier | Gain and bandwidth, V<sub>BIAS2</sub> limit, Miller effect of the input device |
| Spring 2025 | 15 | Negative feedback | Pole and zero placement, feedback factor versus phase margin, Miller compensation |
