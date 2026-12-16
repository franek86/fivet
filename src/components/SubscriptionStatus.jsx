import { Crown } from "lucide-react";
import styled from "styled-components";

import Button from "../components/ui/Button.jsx";

const SubscriptionStatus = ({ subscription }) => {
  const isPremium = subscription === "PREMIUM";
  return (
    <Wrapper>
      <PlanText>
        <PlanName>
          {subscription} PLAN
          <Status>ACTIVE</Status>
        </PlanName>
      </PlanText>

      <Button $variation='icon' $size='medium'>
        <Crown size={22} fill='gold' />
        Upgrade now
      </Button>
    </Wrapper>
  );
};

export default SubscriptionStatus;

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  max-width: 380px;
`;

const PlanText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
`;

const PlanName = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 1.2rem;
  font-weight: 600;
  letter-spacing: 0.4px;
  color: var(--color-text);
`;

const Status = styled.span`
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--color-success);
  background: var(--color-success-600);
  padding: 4px 8px;
  border-radius: 5px;
`;
