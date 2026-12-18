import { Link } from "react-router";
import styled, { css } from "styled-components";

import Button from "../../components/ui/Button.jsx";
import { DEVICE } from "./dashboard.constants.js";

const focusVisible = css`
  &&:focus-visible {
    outline: 2px solid var(--color-accent-600);
    outline-offset: 2px;
  }
`;

export const Page = styled.main`
  width: 100%;
  max-width: var(--device-xl);
  margin: 0 auto;
  padding: 1.6rem 1.2rem 3.2rem;

  @media (min-width: ${DEVICE.sm}) {
    padding: 2.4rem 2rem 4rem;
  }
`;

export const HeaderCard = styled.header`
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.6rem;
  padding: 2rem;
  margin-bottom: 1.6rem;
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius-lg);
  background-color: ${({ $role }) => ($role === "OWNER" ? "var(--dashboard-owner-bg)" : "var(--dashboard-broker-bg)")};
  box-shadow: var(--shadow-sm);

  @media (min-width: ${DEVICE.lg}) {
    padding: 2.8rem 3.2rem;
  }
`;

export const HeaderCopy = styled.div`
  min-width: 0;
`;

export const Greeting = styled.h1`
  font-size: calc(2.2rem + 0.5vw);
  line-height: 1.25;
  color: var(--color-text);
`;

export const Subtitle = styled.p`
  margin-top: 0.6rem;
  font-size: 1.4rem;
  color: var(--color-text-muted);
`;

export const HeroIconWrap = styled.span`
  display: none;
  place-items: center;
  flex: 0 0 auto;
  width: 5.6rem;
  height: 5.6rem;
  border-radius: var(--border-radius-lg);
  background-color: var(--color-white);
  color: ${({ $role }) => ($role === "OWNER" ? "var(--dashboard-owner-accent)" : "var(--dashboard-broker-accent)")};
  box-shadow: var(--shadow-sm);

  @media (min-width: ${DEVICE.sm}) {
    display: grid;
  }
`;

export const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  width: max-content;
  padding: 0.4rem 0.8rem;
  border-radius: var(--border-radius-sm);
  font-size: 1.2rem;
  font-weight: 600;
  text-transform: capitalize;
  background-color: ${({ $tone }) => ($tone === "success" ? "var(--color-success)" : "var(--color-grey-200)")};
  color: ${({ $tone }) => ($tone === "success" ? "var(--color-success-600)" : "var(--color-text-muted)")};
`;

export const StatsGrid = styled.section`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.2rem;
  margin-bottom: 1.6rem;

  @media (min-width: ${DEVICE.sm}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: ${DEVICE.lg}) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;

export const ContentGrid = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.6rem;

  @media (min-width: ${DEVICE.lg}) {
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  }
`;

export const Card = styled.section`
  min-width: 0;
  padding: 1.8rem;
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius-lg);
  background-color: var(--color-white);
  box-shadow: var(--shadow-sm);
`;

export const CardHeader = styled.header`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  margin-bottom: 1.6rem;

  @media (min-width: ${DEVICE.sm}) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

export const CardTitle = styled.h2`
  font-size: calc(1.5rem + 0.2vw);
  font-weight: 600;
  color: var(--color-text);
`;

export const CardHint = styled.p`
  font-size: 1.2rem;
  color: var(--color-text-muted);
`;

export const FocusButton = styled(Button)`
  ${focusVisible}
`;

export const FocusLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: var(--color-accent-600);
  font-weight: 600;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  ${focusVisible}
`;

export const ErrorBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.4rem;
  border-radius: var(--border-radius-md);
  background-color: var(--color-danger);
  color: var(--color-danger-600);
`;
