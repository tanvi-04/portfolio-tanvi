"use client";

import { RESUME_DATA } from "@/lib/resume-data";
import { Section } from "@/components/ui/section";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone } from "lucide-react";

export function Contact() {
    return (
        <Section id="contact" className="pb-24">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
            >
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Get in Touch
                </h2>
                <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center p-6 space-y-4 text-center">
                            <Mail className="h-10 w-10 text-primary" />
                            <h3 className="text-xl font-bold">Email</h3>
                            <a
                                href={`mailto:${RESUME_DATA.contact.email}`}
                                className="text-muted-foreground hover:text-primary hover:underline"
                            >
                                {RESUME_DATA.contact.email}
                            </a>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center p-6 space-y-4 text-center">
                            <Phone className="h-10 w-10 text-primary" />
                            <h3 className="text-xl font-bold">Phone</h3>
                            <a
                                href={`tel:${RESUME_DATA.contact.tel}`}
                                className="text-muted-foreground hover:text-primary hover:underline"
                            >
                                {RESUME_DATA.contact.tel}
                            </a>
                        </CardContent>
                    </Card>
                </div>
                <div className="flex justify-center gap-6 pt-8">
                    {RESUME_DATA.contact.social.map((social) => (
                        <a
                            key={social.name}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground hover:text-primary transition-colors"
                        >
                            <social.icon className="h-8 w-8" />
                            <span className="sr-only">{social.name}</span>
                        </a>
                    ))}
                </div>
            </motion.div>
        </Section>
    );
}
