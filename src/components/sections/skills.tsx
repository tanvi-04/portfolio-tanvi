"use client";

import { RESUME_DATA } from "@/lib/resume-data";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export function Skills() {
    return (
        <Section id="skills">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
            >
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Skills
                </h2>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                    {RESUME_DATA.skills.map((skill) => (
                        <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3 }}
                        >
                            <Badge className="flex items-center gap-2 px-3 py-2 text-sm h-full w-full justify-start hover:bg-secondary/80 transition-colors">
                                <skill.icon className="h-4 w-4" />
                                {skill.name}
                            </Badge>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </Section>
    );
}
