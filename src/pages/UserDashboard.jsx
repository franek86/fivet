import styled from "styled-components";
import { CalendarDays, CheckCheck, Ship } from "lucide-react";

import TopShips from "../components/dashboard/TopShips.jsx";
import Title from "../components/ui/Title.jsx";
import StatisticCard from "../components/ui/StatisticCard.jsx";
import TablePlaceholder from "../components/ui/TablePlaceholder.jsx";

import { useUserDashboardData } from "../hooks/useDashboardStatistic.js";
import OverviewCards from "../features/dashboard/components/OverviewCards.jsx";
import MostViewedBoatsCard from "../features/dashboard/components/MostViewedBoatsCard.jsx";
import SubscriptionUsageCard from "../features/dashboard/components/SubscriptionUsageCard.jsx";
import { useUser } from "../hooks/useAuth.js";

function UserDashboard() {
  const user = useUser();
  const { data, isLoading, isError, refetch } = useUserDashboardData();
  const state = { isLoading, isError, onRetry: refetch };

  if (isLoading) {
    return <TablePlaceholder count={3} />;
  }

  return (
    <Wrap>
      <OverviewCards boats={data?.boatStatistics} inquiries={data?.inquiryStatistics} {...state} />
      <MostViewedBoatsCard boats={data?.mostViewedBoats} role={user?.role} {...state} />
      <SubscriptionUsageCard usage={data?.subscriptionUsage} {...state} />
    </Wrap>
  );
}

export default UserDashboard;

const Wrap = styled.section`
  display: grid;
  gap: 2rem;
`;
