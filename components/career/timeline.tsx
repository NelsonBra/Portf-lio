"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import React from "react";

import { Icons } from "@/components/common/icons";
import ChipContainer from "@/components/ui/chip-container";
import { CareerExperienceInterface } from "@/config/career";

interface TimelineProps {
  experiences: CareerExperienceInterface[];
}

const yearRange = (start: Date, end: Date | "Present") =>
  `${new Date(start).getFullYear()} — ${
    end === "Present" ? "Atual" : new Date(end).getFullYear()
  }`;

const Timeline: React.FC<TimelineProps> = ({ experiences }) => {
  const sorted = [...experiences].sort((a, b) => {
    const dateA = a.endDate === "Present" ? new Date() : a.endDate;
    const dateB = b.endDate === "Present" ? new Date() : b.endDate;
    return (
      dateB.getTime() - dateA.getTime() ||
      b.startDate.getTime() - a.startDate.getTime()
    );
  });

  return (
    <ol className="relative space-y-8 border-l border-border pl-8 md:pl-12">
      {sorted.map((exp, i) => (
        <motion.li
          key={exp.id}
          className="relative"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: i * 0.08 }}
        >
          <span className="absolute -left-[2.6rem] top-7 flex h-5 w-5 items-center justify-center rounded-full border-2 border-primary bg-background md:-left-[3.6rem]">
            {exp.endDate === "Present" && (
              <span className="h-2 w-2 rounded-full bg-primary" />
            )}
          </span>
          <div className="card-hover rounded-3xl border bg-card p-6 md:p-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <h3 className="font-heading text-2xl tracking-wide">
                  {exp.position}
                </h3>
                <p className="text-muted-foreground">
                  {exp.company} · {exp.location}
                </p>
              </div>
              <span className="inline-flex w-fit items-center rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                {yearRange(exp.startDate, exp.endDate)}
              </span>
            </div>
            <ul className="mt-5 space-y-2">
              {exp.description.map((d) => (
                <li key={d} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <Icons.check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {d}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <ChipContainer textArr={exp.skills} />
              <Link
                href={`/career/${exp.id}`}
                className="inline-flex items-center text-sm font-medium text-primary hover:underline"
              >
                Detalhes <Icons.chevronRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
          </div>
        </motion.li>
      ))}
    </ol>
  );
};

export default Timeline;
