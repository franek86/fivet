import styled from "styled-components";

import { useUser } from "../../hooks/useAuth.js";

import NavItem from "./NavItem.jsx";

import { getNavigationForRole } from "../../config/nav/index.js";
import { useQuery } from "@tanstack/react-query";
import { fetchChatConversationApi } from "../../services/apiChat.js";

const StyledNav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

function Nav() {
  const { data: user } = useUser();

  const userPlan = user?.subscription.plan;

  const navLinks = getNavigationForRole(user.role);

  const { data: chatData } = useQuery({
    queryKey: ["conversations", ""],
    queryFn: () => fetchChatConversationApi({ search: "" }),
    staleTime: 30_000,
  });
  const chatUnread = chatData?.conversations?.reduce((s, c) => s + c.unreadCount, 0) ?? 0;

  const badgeValues = {
    "broker.messages.unread": chatUnread,
    "owner.messages.unread": chatUnread,
  };

  return (
    <StyledNav>
      {navLinks.map((item) => {
        return <NavItem key={item.label} item={item} badge={item.badge ? badgeValues[item.badge] : undefined} plan={userPlan} />;
      })}
    </StyledNav>
  );
}

export default Nav;
