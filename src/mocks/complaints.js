import { CATEGORIES, CATEGORY_DEPARTMENT, SLA_HOURS } from "../utils/constants";
import { createRng, intBetween, pick, weighted } from "../utils/helpers";
import { staff } from "./staff";
import { buildings, rooms } from "./buildings";
import plumbing1 from "../assets/images/plumbing1.jpg";
import plumbing2 from "../assets/images/plumbing2.jpg";
import electrical1 from "../assets/images/electrical1.jpg";
import electrical2 from "../assets/images/electrical2.jpg";
import furniture1 from "../assets/images/furniture1.jpg";
import furniture2 from "../assets/images/furniture2.jpg";
import network1 from "../assets/images/network1.jpg";
import network2 from "../assets/images/network2.jpg";
import hvac1 from "../assets/images/hvac1.jpg";
import hvac2 from "../assets/images/hvac2.jpg";

const TEMPLATES = {
  Electrical: [
    ["Flickering tube lights in corridor", "Lights in the corridor flicker continuously, making it hard to read notice boards in the evening."],
    ["Power socket sparking near bench 4", "The wall socket sparks when a laptop charger is plugged in. Students have stopped using it."],
    ["Ceiling fan not working", "The ceiling fan makes a grinding noise and stops after a few minutes of use."],
    ["Frequent MCB tripping", "The main breaker for this floor trips two to three times a day, cutting power to the projectors."],
  ],
  Plumbing: [
    ["Water leakage under wash basin", "Continuous dripping under the basin has caused water to pool on the floor."],
    ["Blocked drain in restroom", "The floor drain is blocked and water overflows during peak hours."],
    ["No water supply on floor", "Taps on this floor have had no water since early morning."],
    ["Leaking flush tank", "The flush tank runs continuously and is wasting a lot of water."],
  ],
  HVAC: [
    ["AC not cooling", "The split AC runs but the room temperature stays above 30°C during lectures."],
    ["Loud noise from AC outdoor unit", "The outdoor unit makes a loud rattling noise that disturbs classes."],
    ["AC water dripping on desks", "Condensate water is dripping from the indoor unit onto the desks below."],
    ["Lab exhaust fan not working", "The exhaust fan has stopped and fumes linger after experiments."],
  ],
  Furniture: [
    ["Broken chairs in classroom", "Six chairs have broken armrests and loose screws, and are unsafe to sit on."],
    ["Wobbly desk in reading area", "Desk legs are uneven and the surface shakes while writing."],
    ["Cupboard lock jammed", "The staff cupboard lock is jammed and files cannot be accessed."],
    ["Damaged whiteboard", "The whiteboard surface is scratched and markers no longer erase cleanly."],
  ],
  "Network/IT": [
    ["Wi-Fi not connecting", "Students cannot connect to CampusNet; the access point shows a red light."],
    ["Projector not detecting HDMI", "The projector shows 'No signal' with every laptop that has been tried."],
    ["LAN ports dead in lab", "Ethernet ports on rows 3 and 4 have no connectivity."],
    ["Slow internet in reading hall", "Pages take more than 30 seconds to load during afternoon hours."],
  ],
  Cleaning: [
    ["Restroom needs deep cleaning", "The restroom has not been cleaned since yesterday and has a strong odour."],
    ["Garbage bins overflowing", "Bins near the staircase are overflowing and attracting insects."],
    ["Oil spill near lift lobby", "An oil spill near the lift lobby is a slipping hazard."],
    ["Dust on windows and sills", "Window panes and sills are covered with thick dust."],
  ],
  Civil: [
    ["Cracks on the wall", "Visible cracks have appeared on the wall near the window frame."],
    ["Seepage from ceiling", "Water seeps through the ceiling after rain and the paint is peeling."],
    ["Broken floor tiles at entrance", "Several floor tiles are broken near the entrance and are a tripping risk."],
    ["Door hinge broken", "The main door hinge is broken and the door no longer closes."],
  ],
  Safety: [
    ["Fire extinguisher expired", "The extinguisher on this floor shows an expiry date from last year."],
    ["Emergency exit light off", "The exit sign light above the staircase is not working."],
    ["Smoke detector beeping", "The smoke detector beeps every few minutes, indicating a low battery."],
    ["Loose staircase railing", "The staircase railing is loose and wobbles when touched."],
  ],
};

const IMAGES = {
  Electrical: [electrical1, electrical2],
  Plumbing: [plumbing1, plumbing2],
  HVAC: [hvac1, hvac2],
  Furniture: [furniture1, furniture2],
  "Network/IT": [network1, network2],
};

const REPORTERS = [
  "Aarav Gupta", "Sophia Williams", "Ishaan Nair", "Olivia Brown", "Diya Kapoor", "Noah Fernandes", "Meera Joshi", "Ethan Clarke",
  "Zara Ahmed", "Kabir Malhotra", "Chloe Dubois", "Aditya Rao", "Hannah Lee", "Riya Bose", "Omar Siddiqui", "Tanvi Desai",
];

const COMMENTS = [
  "Technician has inspected the issue and ordered replacement parts.",
  "Is there any update on this? It is affecting classes.",
  "Spare parts arrived, work will be completed by evening.",
  "Please keep the room unlocked tomorrow morning for access.",
  "Temporary fix applied, permanent repair scheduled.",
  "Thank you, the issue looks resolved now.",
];

const STAGES = ["Assigned", "In Progress", "On Hold", "Resolved", "Closed"];
const STAGE_REACH = {
  Open: [],
  Assigned: ["Assigned"],
  "In Progress": ["Assigned", "In Progress"],
  "On Hold": ["Assigned", "In Progress", "On Hold"],
  Resolved: ["Assigned", "In Progress", "Resolved"],
  Closed: ["Assigned", "In Progress", "Resolved", "Closed"],
};

const rng = createRng(1042);
const NOW = Date.now();
const COUNT = 64;

function buildTimeline(createdAt, status, priority, reporter, assignee) {
  const events = [{ type: "created", message: `Complaint raised by ${reporter}`, actor: reporter, at: createdAt }];
  const age = NOW - createdAt;
  let t = createdAt;
  STAGES.filter((s) => STAGE_REACH[status].includes(s)).forEach((stage) => {
    t += Math.min(age * (0.08 + rng() * 0.14), SLA_HOURS[priority] * 36e5 * (0.15 + rng() * 0.4));
    const message =
      stage === "Assigned" ? `Assigned to technician` : `Status changed to ${stage}`;
    events.push({ type: stage === "Assigned" ? "assigned" : "status", message, actor: stage === "Assigned" ? "Admin" : (assignee?.name || "Technician"), at: t });
  });
  return events.map((e) => ({ ...e, at: new Date(e.at).toISOString() }));
}

export const complaints = [];
