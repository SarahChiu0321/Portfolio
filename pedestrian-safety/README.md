# Optimized Crossroad Management

**Tzu-Yun (Sarah) Chiu** · Independent senior project, Department of Electrical Engineering, National Taipei University · September 2024 – May 2025

[View the project poster (PDF)](poster.pdf) · [Read the full report (PDF)](report.pdf)

A turning driver and a pedestrian at the curb see different parts of an intersection. I built two camera-based prototypes to study how each could receive a timely warning. The roadside system detects approaching vehicles and projects a red or green line for pedestrians. The in-vehicle system segments the zebra crossing, detects road users within it, and uses Monodepth2 to estimate distance from a single forward-facing camera.

## Prototype results

| Measurement | Result |
| --- | ---: |
| YOLO11 object detection, eight classes (mAP at IoU 0.5) | 0.865 |
| Crosswalk segmentation (mAP at IoU 0.5) | 0.939 |
| Roadside vehicle detection throughput | 26 ± 2 frames/s |
| In-vehicle pedestrian detection throughput | 12 ± 1 frames/s |

In three distance checks, objects placed at 5, 10 and 15 m were estimated at 4.6, 9.2 and 14.1 m, respectively. The poster shows the system flow, segmentation examples and precision–recall curves. The report describes the implementation and evaluation in more detail.
