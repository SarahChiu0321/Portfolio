# Analog Circuit Design: Hand-Fabricated PCB

**Tzu-Yun (Sarah) Chiu** · Electronic Circuits Lab I–II, Department of Electrical Engineering, National Taipei University · 2024–2025

[Read the project report (PDF)](pcb-project.pdf)

A three-stage circuit taken from schematic to a working board: design, PCB layout, chemical fabrication and bench measurement.

| Stage | Module | Function |
| --- | --- | --- |
| I | Voltage quadrupler | Converts the AC input to a high-voltage DC output through a four-stage rectifying network |
| II | LDO regulator | Uses an op-amp and a power PMOS to regulate the quadrupler output into a stable 15 V DC rail |
| III | Common-source amplifier | Small-signal amplification |

## Fabrication

The board was made by hand: layout, photo exposure, development, chemical etching, tin plating, drilling and soldering.

## Measured results

| Measurement | Result |
| --- | ---: |
| Quadrupler raw output | 18.1 V |
| LDO regulated output | 15.0 V |
| Common-source amplifier voltage gain | about 1.62 |
