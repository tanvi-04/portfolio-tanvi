import { cn } from "@/lib/utils";
import React from "react";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    id?: string;
}

export function Section({ children, className, id, ...props }: SectionProps) {
    return (
        <section
            id={id}
            className={cn("py-16 md:py-24 lg:py-32", className)}
            {...props}
        >
            <div className="container mx-auto px-4 md:px-6">{children}</div>
        </section>
    );
}
