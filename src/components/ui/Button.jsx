import styled, { css } from "styled-components";

const sizes = {
  small: css`
    font-size: 1.2rem;
    padding: 5px 14px;
  `,
  medium: css`
    font-size: 1.4rem;
    padding: 7px 15px;
  `,
};

const variations = {
  primary: css`
    color: var(--color-white);
    background-color: var(--color-accent);
    border: 1px solid transparent;
    transition: all 0.3s ease-in-out;
    &:hover {
      border: 1px solid var(--color-accent-600);
      background-color: var(--color-bg);
      color: var(--color-accent-600);
    }
  `,
  secondary: css`
    color: var(--color-accent-600);
    background: var(--color-white);
    border: 1px solid var(--color-accent-600);

    &:hover {
      background-color: var(--color-transparent);
    }
  `,
  third: css`
    color: var(--color-white);
    background: var(--color-warning-600);
    border: 1px solid var(--color-warning);

    &:hover {
      color: var(--color-text);
      background-color: var(--color-white);
    }
  `,
  danger: css`
    color: var(--color-white);
    background-color: var(--color-danger-600);

    &:hover {
      opacity: 0.7;
    }
  `,
  icon: css`
    display: flex;
    width: 100%;
    gap: 0.75rem;
    background: var(--color-white);
    border: 1px solid var(--color-border);
    justify-content: flex-start;

    &:hover {
      background: var(--color-border);
    }
  `,
};

const Button = styled.button`
  border: none;
  border-radius: var(--border-radius-lg);
  display: inline-flex;
  font-weight: 600;
  box-shadow: var(--shadow-md);
  align-items: center;
  justify-content: center;
  line-height: 2;

  &:focus {
    outline: none;
  }

  ${(props) => sizes[props.$size]};
  ${(props) => variations[props.$variation]}
`;
Button.defaultProps = {
  $variation: "primary",
  $size: "medium",
};

export default Button;
