/**
 * Sarah Chiu Portfolio Data
 * To update the page, edit the objects and arrays below.
 */

const REPO = "https://github.com/SarahChiu0321/Portfolio/tree/main";

const experienceData = [
    {
        title: "Hardware Engineer, R&D Department",
        meta: "Auden Technologies · Aug 2026 – Present",
        description: "Schematic design in OrCAD Capture, power-board load testing, first-article inspection and debugging of new board revisions, and PCB insertion-loss measurement with a TRL-calibrated vector network analyzer.",
        tags: ["OrCAD Capture", "PNA / VNA", "TRL Calibration", "Board Bring-up"]
    }
];

const projectsData = [
    {
        title: "AI Intelligent Traffic Safety System",
        meta: "Independent Senior Project · 2024 – 2025",
        description: "Two camera-based prototypes for crosswalk safety. A roadside YOLOv11 system detects approaching vehicles and projects red or green laser lines for pedestrians (26 ± 2 FPS). An in-vehicle system segments the zebra crossing, detects road users inside it and estimates distance with Monodepth2 (12 ± 1 FPS). Detection mAP@0.5 0.865 over eight classes; crosswalk segmentation mAP@0.5 0.939.",
        tags: ["YOLOv11", "Monodepth2", "Python"],
        links: [
            { label: "Project page", url: REPO + "/pedestrian-safety" },
            { label: "Report (PDF)", url: REPO + "/pedestrian-safety/report.pdf" },
            { label: "Poster (PDF)", url: REPO + "/pedestrian-safety/poster.pdf" }
        ]
    },
    {
        title: "Analog Circuit Design: PCB and HSPICE",
        meta: "Electronic Circuits Lab I–II · 2024 – 2025",
        description: "Designed and hand-fabricated a three-stage board: voltage quadrupler, LDO regulator (op-amp with power PMOS) and common-source amplifier. The LDO regulated the 18.1 V quadrupler output to 15.0 V; the amplifier gain was about 1.62. In HSPICE, built up a two-stage op-amp with Miller compensation (phase margin from about 0° to 45°), a constant-gm bias source and a bandgap reference checked across temperature, supply and process corners.",
        tags: ["PCB Fabrication", "HSPICE", "Oscilloscope"],
        links: [
            { label: "PCB project", url: REPO + "/analog-circuit" },
            { label: "HSPICE labs", url: REPO + "/analog-circuit/hspice-labs" },
            { label: "Report (PDF)", url: REPO + "/analog-circuit/pcb-project.pdf" }
        ]
    },
    {
        title: "Image Steganography Detection",
        meta: "Team of 4 · Course Project · 2025 – 2026",
        description: "My parts: the LSB embedding/extraction module (three embedding patterns at 1 or 2 bits per channel, round-trip tested), a class-balanced 2,500-image dataset pipeline, and in the team's FastAPI demo the result display, security alert, hidden-text extraction and exportable scan log.",
        tags: ["Python", "NumPy", "FastAPI"],
        links: [
            { label: "Dataset pipeline", url: "https://github.com/SarahChiu0321/steganography-detection" },
            { label: "Team repository", url: "https://github.com/brianhuang326/FinalProject" }
        ]
    }
];

const skillsData = {
    "Design & Simulation": ["OrCAD Capture", "HSPICE", "Verilog"],
    "Lab": ["PNA S-parameter Measurement", "TRL Calibration", "Oscilloscope", "PCB Fabrication & Soldering"],
    "Programming": ["Python", "C/C++", "NumPy", "YOLOv11"],
    "Languages": ["Mandarin (native)", "English", "German (beginner)", "Japanese (beginner)"]
};

const coursesData = [
    "Electrical Circuits", "Circuit Theory", "Electronic Circuits Lab I–II",
    "Microelectronics I–II", "Electromagnetics", "Signals and Systems",
    "Engineering Mathematics I–II", "Digital Systems Design and Laboratory"
];

/**
 * Rendering
 */
function renderSkills() {
    const container = document.getElementById('skills-container');
    if (!container) return;
    Object.entries(skillsData).forEach(([category, skills]) => {
        const div = document.createElement('div');
        div.className = 'skill-category';
        div.innerHTML = `
            <h3>${category}</h3>
            <div class="skill-tags">
                ${skills.map(s => `<span class="tag">${s}</span>`).join('')}
            </div>
        `;
        container.appendChild(div);
    });
}

function renderCards(data, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    data.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        const links = item.links || [];
        card.innerHTML = `
            <span class="meta">${item.meta}</span>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            ${links.length ? `<div class="card-links">${links.map(l =>
                `<a href="${l.url}" target="_blank" rel="noopener">${l.label} →</a>`).join('')}</div>` : ''}
            <div class="card-footer">
                ${item.tags.map(t => `<span class="mini-tag">${t}</span>`).join('')}
            </div>
        `;
        container.appendChild(card);
    });
}

function renderCourses() {
    const container = document.getElementById('courses-container');
    if (!container) return;
    container.innerHTML = coursesData.map(c => `<span class="tag">${c}</span>`).join('');
}

document.addEventListener('DOMContentLoaded', () => {
    renderCards(experienceData, 'experience-container');
    renderCards(projectsData, 'projects-container');
    renderSkills();
    renderCourses();
});
