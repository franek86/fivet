import { Link } from "react-router";
import styled from "styled-components";

import { Ban, CheckCircle2, Clock3, XCircle } from "lucide-react";
import { useVerificationStatus } from "../hooks/useVerificationStatus.js";

const STATUS_CONFIG = {
  PENDING: {
    title: "Your account is pending approval",
    text: "Your account has been created successfully, but an administrator must approve your account before you can use all platform features.",
    icon: Clock3,
  },

  VERIFIED: {
    title: "Your account has been verified",
    text: "Your account has been approved by an administrator.",
    icon: CheckCircle2,
  },

  REJECTED: {
    title: "Your verification was rejected",
    text: "Your account verification has been rejected by an administrator. Please contact support if you believe this was a mistake.",
    icon: XCircle,
  },

  SUSPENDED: {
    title: "Your account has been suspended",
    text: "Your account has been suspended by an administrator. Please contact support for more information.",
    icon: Ban,
  },
};

function VerificationBannerStatus({ status }) {
  if (!status || status === "VERIFIED") return null;

  const config = STATUS_CONFIG[status] ?? STATUS_CONFIG.PENDING;
  const Icon = config.icon;

  return (
    <Container $status={status}>
      <VerificationIcon $status={status}>
        <Icon size={20} />
      </VerificationIcon>
      <VerificationContent>
        <VerificationTitle>{config.title}</VerificationTitle>
        <VerificationText>{config.text}</VerificationText>
      </VerificationContent>
    </Container>
  );
}

export default VerificationBannerStatus;

const Container = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1rem;

  width: 100%;
  padding: 16px 18px;
  margin-bottom: 2rem;

  border: 1px solid var(--color-border);
  border-radius: var(border-radius-lg);

  background: ${({ $status }) => {
    switch ($status) {
      case "PENDING":
        return "var(--color-warning)";

      case "VERIFIED":
        return "var(--color-success)";

      case "REJECTED":
      case "SUSPENDED":
        return "var(--color-danger)";

      default:
        return "var(--color-grey-200)";
    }
  }};
`;

export const VerificationIcon = styled.div`
  width: 38px;
  height: 38px;
  min-width: 38px;

  display: grid;
  place-items: center;

  border-radius: 9px;

  background: var(--color-white);

  color: ${({ $status }) => {
    switch ($status) {
      case "PENDING":
        return "var(--color-warning-600)";

      case "VERIFIED":
        return "var(--color-success-600)";

      case "REJECTED":
      case "SUSPENDED":
        return "var(--color-danger-600)";

      default:
        return "var(--color-text-muted)";
    }
  }};
`;

export const VerificationContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const VerificationTitle = styled.h3`
  margin: 0;
  color: var(--color-text);
  font-size: 1.6rem;
  font-weight: 700;
`;

export const VerificationText = styled.p`
  margin: 0;
  color: var(--color-text-muted);
  font-size: 1.4rem;
  line-height: 1.6;
`;
