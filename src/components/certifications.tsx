"use client";

import { RESUME_DATA } from "@/data/resume";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";

export function Certifications() {
    return (
        <Section id="certifications" delay={0.4}>
            <h2 className="text-2xl font-bold tracking-tight mb-8">Certifications</h2>
            <div className="space-y-6">
                {RESUME_DATA.certifications.map((cert) => (
                    <Card key={cert.title} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                            <h3 className="text-lg font-semibold">{cert.title}</h3>
                            <p className="text-sm text-zinc-400">{cert.issuer}</p>
                        </div>
                        <a href={cert.link} target="_blank" rel="noopener noreferrer" className="text-xs text-indigo-400 hover:text-indigo-300">
                            {new URL(cert.link).hostname}
                        </a>
                    </Card>
                ))}
            </div>
        </Section>
    );
}
