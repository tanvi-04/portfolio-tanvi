"use client";

import { RESUME_DATA } from "@/lib/resume-data";
import { Section } from "@/components/ui/section";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Image from "next/image";

export function Hero() {
    return (
        <Section className="flex min-h-[calc(100vh-3.5rem)] flex-col justify-center">
            <div className="flex flex-col-reverse gap-8 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-col gap-4 md:max-w-[60%]">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl"
                    >
                        Hi, I'm {RESUME_DATA.name} <br className="hidden sm:inline" />
                        <span className="text-muted-foreground">
                            Data Scientist & Engineer
                        </span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="max-w-[700px] text-lg text-muted-foreground sm:text-xl"
                    >
                        {RESUME_DATA.summary}
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="flex flex-wrap gap-4"
                    >
                        <a
                            href="#contact"
                            className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                        >
                            Contact Me <ArrowRight className="ml-2 h-4 w-4" />
                        </a>
                        <a
                            href="/resume.pdf"
                            className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                        >
                            Download Resume <Download className="ml-2 h-4 w-4" />
                        </a>
                    </motion.div>
                </div>
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="relative mx-auto h-40 w-40 overflow-hidden rounded-full border-4 border-muted md:h-64 md:w-64 lg:h-80 lg:w-80"
                >
                    <Image
                        src={RESUME_DATA.avatarUrl}
                        alt={RESUME_DATA.name}
                        fill
                        className="object-cover"
                        priority
                    />
                </motion.div>
            </div>
        </Section>
    );
}
