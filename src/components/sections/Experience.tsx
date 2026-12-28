"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExperienceTimeline } from "@/components/ui/ExperienceTimeline";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      className="section-padding"
      aria-label="Experience"
    >
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Experience"
          title="17+ years at Samsung Electronics."
          description="Progressive journey at Samsung SRIN-Noida — Test Engineer (2008) → Product Owner (2013) → Technical Program Manager (2017)."
        />
        <ExperienceTimeline items={experience} />
      </div>
    </section>
  );
}
