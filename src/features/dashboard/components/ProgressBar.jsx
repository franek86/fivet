import styled from "styled-components";

const fills = {
  accent: "var(--color-accent)",
  success: "var(--color-success-600)",
  warning: "var(--color-warning-600)",
  danger: "var(--color-danger-600)",
};

const Track = styled.div`
  width: 100%;
  height: 0.8rem;
  overflow: hidden;
  border-radius: var(--border-radius-sm);
  background-color: var(--color-grey-200);
`;

const Fill = styled.div`
  width: ${({ $value }) => $value}%;
  height: 100%;
  border-radius: var(--border-radius-sm);
  background-color: ${({ $tone }) => fills[$tone] ?? fills.accent};
  transition: width 0.3s ease;
`;

function ProgressBar({ value, label, tone = "accent" }) {
  const normalized = Math.min(Math.max(value, 0), 100);

  return (
    <Track role='progressbar' aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={normalized}>
      <Fill $value={normalized} $tone={tone} />
    </Track>
  );
}

export default ProgressBar;
