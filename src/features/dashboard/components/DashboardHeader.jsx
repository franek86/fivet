import { Ship } from "lucide-react";
import styled from "styled-components";

import { Greeting, HeaderCard, HeaderCopy, HeroIconWrap, Badge, Subtitle } from "../dashboard.styles.js";

const HeaderBadge = styled(Badge)`
  margin-bottom: 1rem;
`;

function DashboardHeader({ user, role }) {
  const firstName = user?.fullName?.split(" ")[0];

  return (
    <HeaderCard $role={role}>
      <HeaderCopy>
        <HeaderBadge $tone='success'>Overview</HeaderBadge>
        <Greeting>{firstName ? `Welcome, ${firstName}` : "Welcome"}</Greeting>
        <Subtitle>Overview of ships, inquiries and package usage.</Subtitle>
      </HeaderCopy>
      <HeroIconWrap $role={role} aria-hidden='true'>
        <Ship size={26} />
      </HeroIconWrap>
    </HeaderCard>
  );
}

export default DashboardHeader;
