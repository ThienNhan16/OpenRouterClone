import type { Metadata } from "next";

import { MarketingScreen } from "@/components/marketing/marketing-screen";

export const metadata: Metadata = {
  title: "Chat \u2013 OpenRoute",
  description:
    "Try AI models directly in your browser with OpenRoute Chat.",
};

export default function ChatPage() {
  return <MarketingScreen page="chat" />;
}
