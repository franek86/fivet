import { Building2, Handshake, MailQuestion, MessageCircleMore, Ship, TrendingUp } from "lucide-react";

export const ownerNav = [
  { href: "/owner/dashboard", label: "Dashboard", icon: TrendingUp },
  { href: "/owner/vessels", label: "My Vessels", icon: Ship, allowRoles: ["OWNER"] },
  { href: "/owner/brokers", label: "Brokers", icon: Handshake, allowRoles: ["OWNER"], requiredPlan: "STANDARD" },
  { href: "/owner/inquiries", label: "Inquiries", icon: MailQuestion, badge: "openInquiries" },
  {
    href: "/owner/chat",
    label: "Chat",
    icon: MessageCircleMore,
    allowRoles: ["OWNER"],
    badge: "owner.messages.unread",
    requiredPlan: "STANDARD",
  },
  { href: "/owner/profile", label: "Company profile", icon: Building2, allowRoles: ["OWNER"] },
];
