import type { Metadata } from "next";

import { MarketingScreen } from "@/components/marketing/marketing-screen";

export const metadata: Metadata = {
  title: "Announcements \u2013 OpenRoute",
  description:
    "Latest news, updates, and releases from OpenRoute.",
};

export default function AnnouncementsPage() {
  return <MarketingScreen page="announcements" />;
}
