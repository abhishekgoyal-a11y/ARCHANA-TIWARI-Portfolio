"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  ClipboardList,
  FileText,
  GitPullRequest,
  MessageSquare,
  ShieldAlert,
  Workflow,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechLogo } from "@/components/ui/TechLogo";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

const phases = [
  {
    icon: ClipboardList,
    phase: "Requirements",
    activity: "AI-assisted analysis",
    description:
      "Use ChatGPT and Claude to break down epics and feature briefs — surface ambiguities, clarify scope, and align Product, Engineering, QA, and UX on expectations before sprint planning.",
  },
  {
    icon: BrainCircuit,
    phase: "Test Scenarios",
    activity: "Generation & coverage",
    description:
      "Generate functional, regression, integration, and E2E test scenarios from requirements and user stories — accelerating QA planning and coverage review.",
  },
  {
    icon: FileText,
    phase: "Documentation",
    activity: "Delivery & product docs",
    description:
      "Draft program status reports, release notes, PRDs, and stakeholder updates with AI support — faster turnaround, consistent structure, reviewer-ready.",
  },
  {
    icon: MessageSquare,
    phase: "Meetings",
    activity: "MoM & action items",
    description:
      "Summarize stakeholder reviews, PI planning, and daily scrum into crisp minutes with owner-tagged action items — ready to publish to Confluence.",
  },
  {
    icon: ShieldAlert,
    phase: "Risk & Issues",
    activity: "RAID analysis",
    description:
      "Use AI to analyze risks, dependencies, and issues across a programme — draft mitigation options and escalation summaries for executive reviews.",
  },
  {
    icon: Workflow,
    phase: "Delivery Productivity",
    activity: "Everyday ops",
    description:
      "Use GenAI across planning, reporting, documentation, and research tasks — a steady 10-15% productivity lift on routine delivery operations.",
  },
];

const stackItems = ["Claude", "ChatGPT", "Generative AI"] as const;

export function AIQASection() {
  const reduced = usePrefersReducedMotion();

  return (
    <section
      id="ai-qa"
      className="section-padding bg-muted/30"
      aria-label="AI in program delivery"
    >
      <div className="container-narrow">
        <SectionHeading
          eyebrow="AI in Delivery"
          title="Where I use Generative AI day-to-day."
          description="Practical application of ChatGPT and Claude across requirement analysis, test scenario generation, documentation, meeting minutes, risk / issue analysis, and delivery productivity — grounded in real program management operations."
        />

        <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {phases.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.phase}
                initial={reduced ? undefined : { opacity: 0, y: 14 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <div
                  aria-hidden
                  className="absolute left-0 right-0 top-0 h-0.5 bg-gradient-to-r from-violet-500/40 via-primary to-violet-500/40"
                />
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" />
                </div>
                <p className="mb-0.5 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                  {item.phase}
                </p>
                <h3 className="mb-2 text-base font-semibold text-foreground">
                  {item.activity}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            Everyday AI stack
          </p>
          <ul className="flex flex-wrap gap-3">
            {stackItems.map((name) => (
              <li
                key={name}
                className="flex items-center gap-2 rounded-lg border border-border bg-background/60 px-3 py-2"
              >
                <TechLogo name={name} className="h-4 w-4" />
                <span className="text-sm font-medium text-foreground">{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
