import React from "react";
import TablePlaceholder from "../ui/TablePlaceholder.jsx";
import {
  ListContainer,
  ListContentLabel,
  ListHeaderTitle,
  ListLeftContent,
  ListLink,
  ListRightContent,
  ListRow,
  ListTitle,
  Pill,
} from "../ui/DashboardUI.jsx";
import { customFormatDate } from "../../utils/formatDate.js";
import { BadgeCheck, Crown } from "lucide-react";

function RecentSubscribers({ data, isLoading }) {
  if (isLoading) {
    return <TablePlaceholder count={5} />;
  }

  return (
    <ListContainer>
      <ListHeaderTitle>Recent subscribers</ListHeaderTitle>

      {data?.map((subscriber) => (
        <ListRow key={subscriber.id}>
          <ListLeftContent>
            <ListTitle>{subscriber.user.fullName}</ListTitle>
            <ListLink href={`mailto:${subscriber.user.email}`}>{subscriber.user.email}</ListLink>
          </ListLeftContent>
          <ListRightContent>
            <ListContentLabel>{customFormatDate(subscriber.currentPeriodStart)}</ListContentLabel>

            <Pill $status={subscriber.plan}>
              {subscriber.plan === "PREMIUM" && <Crown size={20} fill='gold' />}
              {subscriber.plan === "STANDARD" && <BadgeCheck size={20} color='var(--color-white)' fill='var(--color-success-600)' />}
              {subscriber.plan}
            </Pill>
          </ListRightContent>
        </ListRow>
      ))}
    </ListContainer>
  );
}

export default RecentSubscribers;
