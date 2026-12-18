import { CheckCircle2, Clock3, EyeOff, Mail, MailQuestion, Send, Ship, XCircle } from "lucide-react";

import StatisticCard from "../../../components/ui/StatisticCard.jsx";
import { StatsGrid } from "../dashboard.styles.js";
import DashboardCard from "./DashboardCard.jsx";

const buildItems = (boats, inquiries) => [
  { id: "total", text: "Total vessels", data: boats?.totalBoats, icon: <Ship /> },
  { id: "approved", text: "Approved", data: boats?.approvedBoats, icon: <CheckCircle2 /> },
  { id: "pending", text: "Pending", data: boats?.pendingBoats, icon: <Clock3 /> },
  { id: "rejected", text: "Rejected", data: boats?.rejectedBoats, icon: <XCircle /> },
  { id: "published", text: "Published", data: boats?.publishedBoats, icon: <Send /> },
  { id: "unpublished", text: "Draft", data: boats?.unpublishedBoats, icon: <EyeOff /> },
  { id: "inquiries", text: "Total inqueries", data: inquiries?.totalInquiries, icon: <Mail /> },
  { id: "new", text: "New inquery", data: inquiries?.newInquiries, icon: <MailQuestion /> },
];

function OverviewCards({ boats, inquiries, isLoading, isError, onRetry }) {
  const items = buildItems(boats, inquiries);

  return (
    <DashboardCard
      title='Overview'
      hint='Current vessles and inquery statistics'
      isLoading={isLoading}
      isError={isError}
      isEmpty={!boats && !inquiries}
      emptyMessage='No statistic data'
      skeletonCount={4}
      onRetry={onRetry}
    >
      <StatsGrid>
        {items.map((item) => (
          <StatisticCard key={item.id} text={item.text} data={item.data} icon={item.icon} />
        ))}
      </StatsGrid>
    </DashboardCard>
  );
}

export default OverviewCards;
