"use client";

import { RESUME_DATA } from "@/lib/resume-data";
import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export function Experience() {
    return (
        <Section id="experience">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
            >
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Work Experience
                </h2>
                <div className="space-y-6">
                    {RESUME_DATA.work.map((role, index) => (
                        <motion.div
                            key={role.company + role.start}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Card>
                                <CardHeader>
                                    <div className="flex flex-col justify-between space-y-2 sm:flex-row sm:space-y-0">
                                        <div>
                                            <CardTitle className="text-xl">{role.title}</CardTitle>
                                            <CardDescription className="text-base font-medium text-foreground">
                                                {role.company}
                                            </CardDescription>
                                        </div>
                                        <div className="text-sm text-muted-foreground">
                                            {role.start} - {role.end}
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <ul className="list-disc list-outside ml-4 space-y-2 text-sm text-muted-foreground leading-relaxed">
                                        {role.points?.map((point, i) => (
                                            <li key={i}>{point}</li>
                                        )) ?? <li>{role.description}</li>}
                                    </ul>
                                    <div className="flex flex-wrap gap-2">
                                        {role.badges.map((badge) => (
                                            <Badge key={badge} variant="secondary">
                                                {badge}
                                            </Badge>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </Section>
    );
}
