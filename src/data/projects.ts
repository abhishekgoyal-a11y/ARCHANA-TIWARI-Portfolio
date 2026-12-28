export type Project = {
  id: string;
  name: string;
  description: string;
  approach: string[];
  impact?: string;
  tech: string[];
};

export const projects: Project[] = [
  {
    id: "wearables-galaxy-flagships",
    name: "Samsung Wearables & Galaxy Flagships — Program Delivery",
    description:
      "Technical Program Management for Samsung wearable devices, Galaxy S-series, Fold, and Flip models — aligning product scope, release priorities, and delivery plans across globally distributed teams.",
    approach: [
      "Feature scope + release priority alignment with Product, Engineering, QA, and business stakeholders",
      "Milestone tracking, risk & issue reporting, stakeholder reviews",
      "Global coordination across South Korea, Vietnam, Bangladesh, Istanbul",
      "ChatGPT / Claude used for requirement analysis, MoM, and planning support",
    ],
    impact:
      "On-time delivery for flagship wearable and Galaxy programmes with cross-geo stakeholder alignment.",
    tech: ["Program Mgmt", "Jira", "Confluence", "Agile", "GenAI"],
  },
  {
    id: "smartthings-smartview",
    name: "SmartThings & SmartView — Cross-Platform Product Delivery",
    description:
      "Coordinated development, testing, and release activities for SmartThings and SmartView across mobile applications, web applications, and connected devices — spanning Product Owner and TPM phases.",
    approach: [
      "Feature development, testing, and release coordination across mobile + web + connected devices",
      "Requirements clarification with Product Managers, Engineering, UX, and QA",
      "Dependency assessment and backlog prioritization",
      "Functional, integration, compatibility, usability, performance, and E2E validation oversight",
    ],
    impact:
      "Reliable release cadence across SmartThings and SmartView mobile + connected-device experiences.",
    tech: ["SmartThings", "SmartView", "Mobile", "Web", "Connected Devices"],
  },
  {
    id: "program-governance-raid",
    name: "Program Governance & RAID Management",
    description:
      "Structured Program Management discipline across scope, schedule, risk, resources, stakeholders, communications, quality, and delivery — applying PMP-grade practices to Samsung's product programmes.",
    approach: [
      "Scope, schedule, resource, and budget governance across concurrent product streams",
      "RAID management with weekly stakeholder reviews and escalation discipline",
      "Delivery metrics — velocity, burndown, capacity, release progress, defect trends",
      "Status reporting, executive updates, and release readiness sign-off",
    ],
    impact:
      "Delivery predictability and release readiness improvements through structured program governance.",
    tech: ["PMP", "Risk Mgmt", "RAID", "KPI Reporting", "Release Mgmt"],
  },
  {
    id: "android-qa-foundations",
    name: "Android Smartphone QA — 500+ Devices",
    description:
      "End-to-end manual testing of 500+ Android smartphones across multiple OEMs at Samsung SRIN — functional, regression, compatibility, localization, and exploratory scenarios across diverse hardware / software configurations.",
    approach: [
      "Validated 5G / VoLTE, Wi-Fi, Bluetooth, GPS, NFC, Camera, Biometrics, Sensors, and OTA features",
      "Functional + regression + compatibility + localization + exploratory test scenario design",
      "Defect identification, logging, and tracking via PLM",
      "Close collaboration with developers to accelerate defect resolution",
    ],
    impact:
      "Protected pre-release quality for hundreds of Android devices across multiple Samsung and partner OEM lines.",
    tech: ["Android", "PLM", "Functional", "Regression", "Compatibility"],
  },
];
