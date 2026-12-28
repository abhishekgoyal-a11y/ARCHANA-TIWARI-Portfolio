export type StackGroup = { label: string; items: string[] };

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location?: string;
  summary: string;
  achievements: string[];
  stackGroups: StackGroup[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Technical Program Manager",
    company: "Samsung SRIN",
    period: "Apr 2017 – Jul 2026",
    location: "Noida, India",
    summary:
      "Program ownership across Samsung wearables, Galaxy S-series, Fold / Flip, SmartThings, and SmartView — aligning product, engineering, QA, and business stakeholders on scope, delivery, and release quality with globally distributed teams.",
    achievements: [
      "Collaborated with Product, Engineering, QA, and business stakeholders to align feature scope, release priorities, and delivery plans for Samsung wearable devices, Galaxy S-series, Fold, and Flip models.",
      "Coordinated development, testing, and release activities for SmartThings and SmartView across mobile applications, web applications, and connected devices.",
      "Worked with Product Managers and technical teams to clarify requirements, resolve ambiguities, assess dependencies, and align deliverables with business objectives and customer needs.",
      "Coordinated globally distributed teams across South Korea, Vietnam, Bangladesh, Istanbul, and other locations to support timely delivery and effective stakeholder communication.",
      "Partnered with Engineering and QA teams to track defects, assess release risks, validate enhancements, and balance delivery timelines with product quality.",
      "Monitored defect trends, release readiness, and delivery metrics to identify gaps, communicate risks, and improve execution and product stability.",
      "Managed milestone tracking, risk and issue reporting, stakeholder reviews, and delivery documentation. Used ChatGPT and Claude to support requirement analysis, meeting summaries, planning, and documentation.",
    ],
    stackGroups: [
      { label: "Products", items: ["Samsung Wearables", "Galaxy S-series", "Galaxy Fold", "Galaxy Flip", "SmartThings", "SmartView"] },
      { label: "Program", items: ["Scope", "Schedule", "Budget", "Release Mgmt", "RAID"] },
      { label: "Agile", items: ["Scrum", "Sprint Planning", "PI Planning", "Retrospectives"] },
      { label: "Tools", items: ["Jira", "Confluence", "MS Project", "ChatGPT", "Claude"] },
    ],
  },
  {
    role: "Product Owner",
    company: "Samsung SRIN",
    period: "May 2013 – Mar 2017",
    location: "Noida, India",
    summary:
      "Supported the evolution of Samsung applications — including SmartThings and SmartView — by coordinating feature development, testing, and releases across mobile and connected-device experiences.",
    achievements: [
      "Collaborated with Product Managers, Engineering, UX, and QA to clarify business requirements, understand user needs, and ensure shared understanding of feature expectations.",
      "Worked with product stakeholders to track feature priorities, clarify scope, manage dependencies, and align delivery activities with release objectives.",
      "Facilitated coordination between Engineering, QA, UX, and business teams to resolve requirements-related issues and maintain alignment throughout development.",
      "Supported functional, integration, compatibility, usability, performance, and end-to-end validation to help deliver reliable application experiences.",
      "Monitored defects, validation progress, and release risks, escalating issues and coordinating resolution to support product stability and timely releases.",
      "Prepared status updates and product documentation to support requirement analysis, collaboration, and delivery efficiency.",
    ],
    stackGroups: [
      { label: "Products", items: ["SmartThings", "SmartView"] },
      { label: "Lifecycle", items: ["Requirements", "User Stories", "Backlog", "Prioritization"] },
      { label: "Quality", items: ["Functional", "Integration", "Compatibility", "Usability", "E2E"] },
      { label: "Collaboration", items: ["Product", "Engineering", "UX", "QA"] },
    ],
  },
  {
    role: "Test Engineer — QA",
    company: "Samsung SRIN",
    period: "Dec 2008 – Apr 2013",
    location: "Noida, India",
    summary:
      "End-to-end manual testing of 500+ Android smartphones across multiple OEMs — validating functionality, stability, performance, and user experience before commercial release.",
    achievements: [
      "Performed end-to-end manual testing of 500+ Android smartphones across multiple OEMs, validating functionality, stability, performance, and user experience before commercial release.",
      "Designed and executed comprehensive functional, regression, compatibility, localization, and exploratory test scenarios, ensuring high product quality across diverse hardware and software configurations.",
      "Identified, logged, and tracked critical defects using PLM, collaborating closely with developers and product teams to accelerate defect resolution and improve release quality.",
      "Validated key mobile features including 5G / VoLTE, Wi-Fi, Bluetooth, GPS, NFC, Camera, Biometrics, Sensors, OTA updates, and application interoperability across multiple Android versions.",
    ],
    stackGroups: [
      { label: "Platforms", items: ["Android", "500+ OEMs"] },
      { label: "Testing", items: ["Functional", "Regression", "Compatibility", "Localization", "Exploratory"] },
      { label: "Features", items: ["5G / VoLTE", "Wi-Fi · Bluetooth", "GPS · NFC", "Camera · Biometrics", "OTA"] },
      { label: "Defect Mgmt", items: ["PLM"] },
    ],
  },
];
