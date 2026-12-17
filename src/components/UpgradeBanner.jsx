import { Lock, Sparkles, ArrowRight, Check } from "lucide-react";
import { Link } from "react-router";
import styled from "styled-components";

import Button from "./ui/Button.jsx";

function UpgradeBanner({
  variant = "card",
  title = "Upgrade your plan",
  description,
  features = [],
  to = "/pricing",
  cta = "Upgrade plan",
}) {
  if (variant === "banner") {
    return (
      <Banner>
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <Sparkles size={18} color='var(--color-accent)' />
          <span style={{ color: "var(--color-text)" }}>
            <strong>{title}</strong>
            {description && ` ${description}`}
          </span>
        </div>
        <Link to={to}>
          <Button>
            {cta} <ArrowRight size={16} />
          </Button>
        </Link>
      </Banner>
    );
  }

  return (
    <Card>
      <IconWrap>
        <Lock size={26} />
      </IconWrap>
      <Title>{title}</Title>
      {description && <Text>{description}</Text>}
      {features.length > 0 && (
        <Features>
          {features.map((f) => (
            <li key={f}>
              <Check size={14} /> {f}
            </li>
          ))}
        </Features>
      )}

      <Link to={to}>
        <Button>
          {cta} <ArrowRight size={16} />
        </Button>
      </Link>
    </Card>
  );
}

export default UpgradeBanner;

const Card = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1rem;
  padding: 3rem 2rem;
  border: 1px dashed var(--color-border);
  border-radius: var(--border-radius-lg);
  background: var(--color-white);
`;

const Banner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  padding: 0.9rem 1.2rem;
  border: 1px solid var(--color-accent);
  border-radius: var(--border-radius-md);
  background: color-mix(in srgb, var(--color-accent) 8%, transparent);
`;

const IconWrap = styled.div`
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  color: var(--color-accent);
  background: color-mix(in srgb, var(--color-accent) 12%, transparent);
`;

const Title = styled.h3`
  margin: 0;
  color: var(--color-text);
`;

const Text = styled.p`
  margin: 0;
  max-width: 44ch;
  color: var(--color-text);
  opacity: 0.75;
`;

const Features = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 0.4rem;
  text-align: left;
  color: var(--color-text);
`;
