import { Link, useSearchParams } from "react-router";
import styled from "styled-components";
import { useQuery } from "@tanstack/react-query";
import { fetchPaymentDetailsApi } from "../services/apiPayments.js";

import { ArrowLeft, Check, Download, Mail } from "lucide-react";

import Title from "../components/ui/Title.jsx";
import Spinner from "../components/Spinner.jsx";
import { formatStripeAmount } from "../utils/formattedPrice.js";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const { data, isLoading, isError } = useQuery({
    queryKey: ["payments", sessionId],
    queryFn: () => fetchPaymentDetailsApi(sessionId),
    enabled: !!sessionId,
  });

  if (isLoading) return <Spinner />;
  if (isError) return <div>Error...</div>;

  return (
    <Page>
      <Card>
        <SuccessIcon>
          <Check size={36} strokeWidth={3} />
        </SuccessIcon>

        <Title tag='h1'>Payment Successful!</Title>

        <Description>
          Your payment has been processed successfully. You
          <br />
          will receive a confirmation email shortly.
        </Description>

        <DetailsCard>
          <DetailRow>
            <DetailLabel>Plan</DetailLabel>
            <DetailValue>{data.plan}</DetailValue>
          </DetailRow>
          <DetailRow>
            <DetailLabel>Amount</DetailLabel>
            <DetailValue>{formatStripeAmount(data.amount, data.currency, "en-EN")}</DetailValue>
          </DetailRow>

          <DetailRow $border>
            <DetailLabel>Transaction ID</DetailLabel>

            <TransactionId>{data.invoice.number}</TransactionId>
          </DetailRow>
        </DetailsCard>

        <ReceiptMessage>
          <Mail size={30} strokeWidth={2} />

          <span>Receipt sent to email</span>
        </ReceiptMessage>

        <ButtonGroup>
          <DownloadButton href={data.invoice.pdf} download>
            <Download size={25} strokeWidth={2.2} />
            <span>Download Receipt</span>
          </DownloadButton>

          <ReturnButton to='/'>
            <ArrowLeft size={27} strokeWidth={2.2} />
            <span>Login to Dashboard</span>
          </ReturnButton>
        </ButtonGroup>

        <SupportText>Need help? Contact our support team at support@techstore.com</SupportText>
      </Card>
    </Page>
  );
};

export default PaymentSuccess;

export const Page = styled.main`
  min-height: 100vh;
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 2rem;
  background: var(--color-bg);
`;

export const Card = styled.section`
  width: 100%;
  max-width: 640px;
  min-height: calc(100vh - 40px);
  padding: 2.6rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius-lg);
`;

export const SuccessIcon = styled.div`
  width: 6rem;
  height: 6rem;
  margin-bottom: 2.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: var(--color-success);
  color: var(--color-success-600);
`;

export const Description = styled.p`
  margin: 26px 0 50px;
  max-width: 640px;
  font-size: 1.5rem;
  line-height: 1.45;
  font-weight: 400;
  color: var(--color-text-muted);
  text-align: center;
`;

export const DetailsCard = styled.div`
  width: 100%;
  padding: 1rem 2rem;
  background: #f5f5f7;
  border-radius: var(--border-radius-lg);
`;

export const DetailRow = styled.div`
  min-height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  ${({ $border }) =>
    $border &&
    `
      border-top: 1px solid var(--color-border);
      margin-top: 4px;
      padding-top: 4px;
    `}
`;

export const DetailLabel = styled.span`
  font-size: 1.7rem;
  line-height: 1.2;
  font-weight: 400;
  color: var(--color-text-muted);
`;

export const DetailValue = styled.span`
  font-size: 1.7rem;
  line-height: 1.2;
  font-weight: 600;
  color: var(--color-text);
  text-align: right;
`;

export const TransactionId = styled.span`
  padding: 7px 16px;
  border: 1px solid var(--color-border);
  border-radius: 14px;
  font-size: 1.5rem;
  font-weight: 500;
  color: var(--color-text);
  background: #f8f8f9;
  white-space: nowrap;
`;

export const ReceiptMessage = styled.div`
  width: 100%;
  margin-top: 3rem;
  padding: 2rem 1.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  box-sizing: border-box;
  border-radius: var(--border-radius-lg);
  background: var(--color-border);
  color: var(--color-text);
  font-size: 1.5rem;
  font-weight: 400;

  svg {
    flex-shrink: 0;
  }
`;

export const ButtonGroup = styled.div`
  width: 100%;
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

export const DownloadButton = styled.a`
  width: 100%;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  border: none;
  border-radius: var(--border-radius-lg);
  background: var(--color-accent);
  color: var(--color-white);
  font-size: 1.5rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    transform 0.15s ease,
    opacity 0.15s ease;

  &:hover {
    opacity: 0.9;
  }

  &:active {
    transform: scale(0.99);
  }
`;

export const ReturnButton = styled(Link)`
  width: 100%;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius-lg);
  background: var(--color-bg);
  color: var(--color-text);
  font-size: 1.5rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background 0.15s ease,
    transform 0.15s ease;

  &:hover {
    background: #fafafa;
  }

  &:active {
    transform: scale(0.99);
  }
`;

export const SupportText = styled.p`
  margin: 2rem 0 0;
  font-size: 1.4rem;
  line-height: 1.4;
  color: var(--color-text-muted);
  text-align: center;
`;
