import styled, { css } from "styled-components";

/* SECTION CARD */

export const Section = styled.section`
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: 14px;
  box-shadow: var(--shadow-sm);
  overflow: hidden;
`;

export const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 20px 22px;
  border-bottom: 1px solid var(--color-border);

  @media (max-width: 480px) {
    padding: 17px;
  }
`;

export const SectionHeading = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
`;

export const SectionTitle = styled.h3`
  margin: 0;
  color: var(--color-text);
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.2px;
`;

export const SectionSubtitle = styled.p`
  margin: 0;
  color: var(--color-text-muted);
  font-size: 12px;
  line-height: 1.5;
`;

export const SectionAction = styled.div`
  flex-shrink: 0;
`;

export const SectionBody = styled.div`
  padding: 22px;

  @media (max-width: 480px) {
    padding: 17px;
  }
`;

/* USER FIELD */

export const Field = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 11px;
  min-width: 0;
`;

export const FieldIcon = styled.div`
  width: 34px;
  height: 34px;
  min-width: 34px;
  display: grid;
  place-items: center;

  color: var(--color-accent);
  background: var(--color-grey-200);
  border-radius: 9px;
`;

export const FieldContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
  padding-top: 1px;
`;

export const FieldLabel = styled.span`
  color: var(--color-text-muted);
  font-size: 11px;
  font-weight: 500;
`;

const fieldValueStyle = css`
  font-size: 13px;
  font-weight: 600;
  line-height: 1.5;
  overflow-wrap: anywhere;
`;

export const FieldValue = styled.span`
  ${fieldValueStyle};
  color: var(--color-text);
`;

export const FieldLink = styled.a`
  ${fieldValueStyle};
  color: var(--color-accent);
  text-decoration: none;
  transition: color 0.2s;

  &:hover {
    color: var(--color-accent-600);
    text-decoration: underline;
  }
`;

/* STATUS BADGE */

export const badgeVariants = {
  PENDING: css`
    --badge-bg: var(--color-warning);
    --badge-color: var(--color-warning-600);
  `,

  VERIFIED: css`
    --badge-bg: var(--color-success);
    --badge-color: var(--color-success-600);
  `,

  SUSPENDED: css`
    --badge-bg: var(--color-danger);
    --badge-color: var(--color-danger-600);
  `,

  REJECTED: css`
    --badge-bg: var(--color-danger);
    --badge-color: var(--color-danger-600);
  `,

  DEFAULT: css`
    --badge-bg: var(--color-grey-200);
    --badge-color: var(--color-text-muted);
  `,
};

export const Badge = styled.span`
  ${({ $variant }) => $variant || badgeVariants.DEFAULT};

  display: inline-flex;
  align-items: center;
  gap: 7px;
  width: fit-content;
  padding: 6px 10px;

  color: var(--badge-color);
  background: var(--badge-bg);
  border-radius: 7px;

  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.3px;
  white-space: nowrap;

  span {
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: currentColor;
  }
`;
