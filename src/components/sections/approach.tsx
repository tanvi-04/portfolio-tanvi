"use client";

import { Section } from "@/components/ui/section";
import { motion } from "framer-motion";

export function Approach() {
    return (
        <Section id="approach" className="bg-secondary/20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
            >
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    My Approach
                </h2>
                <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
                    <div className="space-y-4">
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            I approach software development with a problem-solving mindset and a focus on delivering results that drive real business value.
                        </p>
                        <p className="text-base text-muted-foreground leading-relaxed">
                            I begin by deeply understanding the core issue — whether it's a user pain point, a performance bottleneck, or a product gap. From there, I break problems into manageable components and design scalable, efficient solutions that align with both technical requirements and business objectives.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <p className="text-base text-muted-foreground leading-relaxed">
                            I value clean architecture, maintainable code, and choosing the right tools for the job — not just the newest. I prioritize performance, accessibility, and usability to ensure every product I work on delivers a seamless experience to its users.
                        </p>
                        <p className="text-base text-muted-foreground leading-relaxed">
                            I'm collaborative by nature and thrive in environments where feedback, iteration, and shared ownership lead to better outcomes. Whether working independently or within a cross-functional team, I communicate clearly, move with purpose, and stay focused on delivering impact — not just features.
                        </p>
                        <p className="text-base font-medium text-foreground leading-relaxed">
                            Ultimately, my goal is to build technology that solves problems, supports growth, and makes a measurable difference.
                        </p>
                    </div>
                </div>
            </motion.div>
        </Section>
    );
}
