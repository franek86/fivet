import { BadgeCheck, Crown } from "lucide-react";
import styled from "styled-components";

const Label = styled.div`
  height: 40px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1.2rem;
  background: linear-gradient(135deg, #9ca3af 0%, #bcc2cc 28%, #dce0e6 36%, #a5acb8 48%, #838a96 100%);
  color: var(--color-text);
  border-radius: var(--border-radius-lg);
  padding: 0.8rem;
`;

const SubscriptionStatus = ({ subscription }) => {
  console.log(subscription);
  return (
    <Label>
      {subscription === "PREMIUM" && <Crown size={22} fill='gold' />}
      {subscription === "STANDARD" && <BadgeCheck size={24} color='var(--color-white)' fill='var(--color-success-600)' />}
      {subscription}
    </Label>
  );
};

export default SubscriptionStatus;
