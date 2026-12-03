# Analog Circuit Design: PCB and HSPICE

**Tzu-Yun (Sarah) Chiu** · Electronic Circuits Lab I–II, National Taipei University · 2024–2025

Two parts of the same course sequence: a hand-fabricated PCB built and measured on the bench, and a semester of HSPICE simulation labs.

- [Hand-fabricated PCB](#hand-fabricated-pcb) · [project report (PDF)](pcb-project.pdf)
- [HSPICE labs](hspice-labs): two-stage op-amp with Miller compensation, bandgap reference, current mirrors, frequency dividers

## Hand-fabricated PCB

A three-stage circuit taken from schematic to a working board: design, PCB layout, chemical fabrication and bench measurement.

| Stage | Module | Function |
| --- | --- | --- |
| I | Voltage quadrupler | Converts the AC input to a high-voltage DC output through a four-stage rectifying network |
| II | LDO regulator | Uses an op-amp and a power PMOS to regulate the quadrupler output into a stable 15 V DC rail |
| III | Common-source amplifier | Small-signal amplification |

### Layout

| Traces | Components |
| --- | --- |
| ![PCB trace layout](pcb-layout-top.png) | ![PCB component layout](pcb-layout-bottom.png) |

### Fabrication

The board was made by hand: layout, photo exposure, development, chemical etching, tin plating, drilling and soldering.

### Measured results

| Measurement | Result |
| --- | ---: |
| Quadrupler raw output | 18.1 V |
| LDO regulated output | 15.0 V |
| Common-source amplifier voltage gain | about 1.62 |
