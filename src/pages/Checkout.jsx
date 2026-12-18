import { useEffect } from "react";
import { Navigate, useSearchParams } from "react-router";
import styled from "styled-components";
import { ShieldCheck } from "lucide-react";

import { useMutation } from "@tanstack/react-query";
import { stripeSubscribeApi } from "../services/apiStripe.js";

import Title from "../components/ui/Title.jsx";

const PAID_PLANS = ["STANDARD", "PREMIUM"];

const normalizePlan = (plan) => {
  const value = String(plan ?? "").trim().toUpperCase();
  return !value || value === "STARTER" ? "FREE" : value;
};

function Checkout() {
  const [searchParams] = useSearchParams();
  const plan = normalizePlan(searchParams.get("plan"));

  const { mutate, isPending, isError } = useMutation({
    mutationFn: stripeSubscribeApi,
    onSuccess: (data) => {
      window.location.href = data.checkoutUrl;
    },
  });

  useEffect(() => {
    if (PAID_PLANS.includes(plan)) mutate(plan);
  }, [plan, mutate]);

  if (!PAID_PLANS.includes(plan)) return <Navigate to='/' replace />;

  if (isPending) {
    return (
      <Container>
        <Title tag='h1'>Preparing your checkout </Title>
        <Content>
          <ShieldCheck size={60} color='#16825d' />
          You are being securely redirected to Stripe to complete your subscription.
        </Content>
      </Container>
    );
  }

  if (isError) {
    return (
      <Container>
        <Title tag='h1'>Something went wrong</Title>
        <Content>
          <p>We couldn&apos;t start your checkout.</p>
          <div>Try again</div>
        </Content>
      </Container>
    );
  }
  return null;
}

export default Checkout;

const Container = styled.main`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: calc(100vh - 80px);
`;

const Content = styled.div`
  max-width: 640px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 1rem;
  color: var(--color-text-muted);
`;
