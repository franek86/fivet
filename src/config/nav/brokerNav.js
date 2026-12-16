import { TrendingUp, Ship, Search, Building2, MailQuestion, MessageCircleMore } from "lucide-react";

export const brokerNav = [
  { href: "/broker/dashboard", label: "Dashboard", icon: TrendingUp },
  { href: "/broker/vessels", label: "My Vessels", icon: Ship },
  { href: "/broker/find-owners", label: "Find Owners", icon: Search, requiredPlan: "STANDARD" },
  { href: "/broker/inquiries", label: "Inquiries", icon: MailQuestion, badge: "openInquiries" },
  { href: "/broker/chat", label: "Chat", icon: MessageCircleMore, badge: "broker.messages.unread", requiredPlan: "STANDARD" },
  { href: "/broker/profile", label: "Company Profile", icon: Building2 },
];
