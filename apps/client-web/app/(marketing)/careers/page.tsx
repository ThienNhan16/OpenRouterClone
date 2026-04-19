import type { Metadata } from "next";

import { Badge, Card, SectionHeading } from "@openroute/ui";

const OPEN_ROLES = [
  { title: "Senior Backend Engineer", team: "Infrastructure", location: "Remote", type: "Full-time" },
  { title: "Frontend Engineer", team: "Product", location: "Remote", type: "Full-time" },
  { title: "ML Infrastructure Engineer", team: "AI/ML", location: "Remote", type: "Full-time" },
  { title: "Developer Advocate", team: "DevRel", location: "Remote", type: "Full-time" },
  { title: "Product Designer", team: "Design", location: "Remote", type: "Full-time" }
];

export const metadata: Metadata = {
  title: "Careers \u2013 OpenRoute",
  description: "Join the team building the future of AI infrastructure.",
};

export default function CareersPage() {
  return (
    <div className="space-y-10">
      <SectionHeading
        eyebrow="Careers"
        title="Join our team"
        description="Help us build the future of AI infrastructure. We're hiring across engineering, product, and design."
      />
      <div className="space-y-4">
        {OPEN_ROLES.map((role) => (
          <Card key={role.title} className="flex items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold">{role.title}</h3>
              <p className="text-sm text-[color:var(--muted-foreground)]">{role.team} &middot; {role.location}</p>
            </div>
            <Badge tone="success">{role.type}</Badge>
          </Card>
        ))}
      </div>
      <Card className="space-y-4">
        <h3 className="text-xl font-semibold">Don&apos;t see your role?</h3>
        <p className="text-sm text-[color:var(--muted-foreground)]">
          We&apos;re always looking for talented people. Send us your resume and a note about what you&apos;d
          like to work on, and we&apos;ll keep you in mind for future openings.
        </p>
      </Card>
    </div>
  );
}
