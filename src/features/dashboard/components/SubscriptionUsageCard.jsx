import { ArrowUpRight } from "lucide-react";
import styled from "styled-components";
import { Link } from "react-router";

import { PRICING_PATH } from "../dashboard.constants.js";
import { Badge, FocusButton } from "../dashboard.styles.js";
import DashboardCard from "./DashboardCard.jsx";
import ProgressBar from "./ProgressBar.jsx";

const UsageList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
`;

const UsageTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 0.8rem;
`;

const UsageName = styled.span`
  color: var(--color-text);
  font-size: 1.4rem;
  font-weight: 600;
`;

const UsageValue = styled.span`
  color: var(--color-text);
  font-size: 1.3rem;
  font-weight: 600;
`;

const UsageMeta = styled.p`
  margin-top: 0.6rem;
  color: var(--color-text-muted);
  font-size: 1.2rem;
`;

const UpgradeWrap = styled.div`
  margin-top: 2rem;
  padding-top: 1.6rem;
  border-top: 1px solid var(--color-border);
`;

const getTone = (percentage) => {
  if (percentage >= 100) return "danger";
  if (percentage >= 80) return "warning";
  return "accent";
};

const UsageRow = ({ name, metric }) => (
  <div>
    <UsageTop>
      <UsageName>{name}</UsageName>
      <UsageValue>
        {metric.used} / {metric.limit}
      </UsageValue>
    </UsageTop>
    <ProgressBar value={metric.percentage} tone={getTone(metric.percentage)} label={`${name}: ${metric.percentage}% iskorišteno`} />
    <UsageMeta>{metric.remaining} remaining</UsageMeta>
  </div>
);

function SubscriptionUsageCard({ usage, isLoading, isError, onRetry }) {
  return (
    <DashboardCard
      title='Plan usage'
      hint='Vessels and images'
      action={usage ? <Badge $tone={usage.plan === "PREMIUM" ? "success" : "neutral"}>{usage.plan}</Badge> : null}
      isLoading={isLoading}
      isError={isError}
      isEmpty={!usage}
      emptyMessage='No plan data'
      skeletonCount={3}
      onRetry={onRetry}
    >
      <UsageList>
        <UsageRow name='Vessels' metric={usage.boats} />
        <UsageRow name='Images' metric={usage.images} />
      </UsageList>

      {usage.plan !== "PREMIUM" && (
        <UpgradeWrap>
          <FocusButton as={Link} to={PRICING_PATH} $variation='secondary' $size='small'>
            Upgrade plan
            <ArrowUpRight size={14} aria-hidden='true' />
          </FocusButton>
        </UpgradeWrap>
      )}
    </DashboardCard>
  );
}

export default SubscriptionUsageCard;
