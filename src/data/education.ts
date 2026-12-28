export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  detail?: string;
};

export type Certification = {
  title: string;
  issuer: string;
  date?: string;
};

export type Achievement = {
  title: string;
  detail?: string;
};

export const education: EducationItem[] = [
  {
    degree: "B.E. — Computer Science",
    institution: "",
    period: "2014 – 2017",
  },
  {
    degree: "Diploma in Information Technology",
    institution: "BTEUP, Lucknow, U.P.",
    period: "2005 – 2008",
  },
];

export const certifications: Certification[] = [
  {
    title: "Project Management Professional (PMP®)",
    issuer: "PMI",
  },
  {
    title: "ISTQB Advanced — CTAL Test Manager",
    issuer: "ISTQB",
  },
  {
    title: "ISTQB Foundation",
    issuer: "ISTQB",
  },
];

export const achievements: Achievement[] = [
  {
    title: "Best Spot Award — Circle of Joy",
    detail: "Samsung SRIN · Jan 2025 & Dec 2024.",
  },
  {
    title: "Paramount Achievement — 2023",
    detail: "Samsung SRIN.",
  },
  {
    title: "Best Project Award — A-Series (2020)",
    detail: "Samsung SRIN.",
  },
  {
    title: "Best Squad Award — 2019",
    detail: "Samsung SRIN.",
  },
  {
    title: "Employee of the Month — Jul 2014 & Aug 2020",
    detail: "Samsung SRIN.",
  },
  {
    title: "CEO Award — M-Series (2016) & CTO Award (2016)",
    detail: "Samsung SRIN.",
  },
  {
    title: "Outstanding Performer Annual Award — 2012",
    detail: "Samsung SRIN.",
  },
  {
    title: "International Assignments",
    detail: "Suwon, South Korea (2018) · Vietnam (2016) · Nepal (2015).",
  },
];
