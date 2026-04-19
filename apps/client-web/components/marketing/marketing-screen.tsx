import { AnnouncementsScreen, AppsScreen, ChatScreen, EnterpriseScreen, PricingScreen, ProvidersScreen, RankingsScreen } from "./marketing-pages";
import { HomeScreen } from "./home-screen";

type MarketingScreenProps = {
  page: "home" | "pricing" | "enterprise" | "rankings" | "apps" | "chat" | "announcements" | "providers";
};

export function MarketingScreen({ page }: MarketingScreenProps) {
  switch (page) {
    case "pricing":
      return <PricingScreen />;
    case "enterprise":
      return <EnterpriseScreen />;
    case "rankings":
      return <RankingsScreen />;
    case "apps":
      return <AppsScreen />;
    case "chat":
      return <ChatScreen />;
    case "announcements":
      return <AnnouncementsScreen />;
    case "providers":
      return <ProvidersScreen />;
    default:
      return <HomeScreen />;
  }
}
