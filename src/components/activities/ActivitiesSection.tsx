"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Users, HeartHandshake, Compass, Award } from "lucide-react";
import { activitiesData } from "@/data/activities";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { EASINGS, DURATIONS, VIEWPORT_CONFIG } from "@/lib/motion";

interface ActivitiesSectionProps {
  showHeader?: boolean;
}

export function ActivitiesSection({ showHeader = true }: ActivitiesSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Leadership":
        return <Award className="w-4 h-4 text-[#8387C3]" />;
      case "Volunteering":
        return <HeartHandshake className="w-4 h-4 text-[#8387C3]" />;
      case "Technical Club":
        return <Compass className="w-4 h-4 text-[#8387C3]" />;
      default:
        return <Users className="w-4 h-4 text-[#8387C3]" />;
    }
  };

  return (
    <section id="activities" className="py-20 lg:py-28 bg-[#0E1017]/92 backdrop-blur-[2px] border-t border-[rgba(255,255,255,0.06)] relative">
      <div className="max-w-[1536px] 2xl:max-w-[1720px] mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        {showHeader && (
          <SectionHeading
            number="[ 07 ]"
            tag="EXTRACURRICULAR LEADERSHIP // FIELD ENGAGEMENT"
            title="Beyond the classroom."
            description="Documenting student collaboration, peer mentorship, tech symposium logistics, and community outreach beyond code repositories."
          />
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {activitiesData.map((activity, idx) => (
            <motion.article
              key={activity.id}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{
                duration: DURATIONS.smallContent,
                delay: Math.min(idx * 0.08, 0.24),
                ease: EASINGS.softCinematic,
              }}
              className="rounded-xl bg-[#171924] border border-[rgba(255,255,255,0.08)] card-interactive p-7 flex flex-col justify-between shadow-xl group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-[#1E2030] border border-[rgba(255,255,255,0.08)]">
                      {getCategoryIcon(activity.category)}
                    </div>
                    <Badge variant="status">{activity.category}</Badge>
                  </div>
                  <span className="font-code text-xs text-[#9A9EB8]">
                    {activity.period}
                  </span>
                </div>

                <div>
                  <h3 className="font-editorial text-2xl font-normal text-[#F0EEF4] group-hover:text-[#8387C3] transition-colors">
                    {activity.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <span className="text-sm font-medium text-[#8387C3]">
                      {activity.role}
                    </span>
                    <span className="text-xs text-[#9A9EB8]">•</span>
                    <span className="text-xs text-[#A5A9C0]">
                      {activity.organization}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-[#A5A9C0] leading-relaxed font-light">
                  {activity.description}
                </p>

                <div className="pt-2 border-t border-[rgba(255,255,255,0.08)]">
                  <span className="font-code text-[11px] text-[#8387C3] uppercase tracking-wider block mb-2 font-semibold">
                    Direct Contributions:
                  </span>
                  <ul className="space-y-1.5 text-xs text-[#A5A9C0] font-light">
                    {activity.contributions.map((contribution, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#8387C3] shrink-0">•</span>
                        <span>{contribution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {activity.impactOutcome && (
                <div className="mt-6 pt-4 border-t border-[rgba(255,255,255,0.08)] bg-[#111218] -mx-7 -mb-7 px-7 py-3.5 rounded-b-xl flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3 text-xs font-code">
                  <span className="text-[#8387C3] uppercase font-semibold shrink-0 tracking-wider">
                    OUTCOME:
                  </span>
                  <span className="text-[#F0EEF4] font-light leading-relaxed">
                    {activity.impactOutcome}
                  </span>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
