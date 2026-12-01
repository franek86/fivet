import styled from "styled-components";

export const FilterLayout = styled.div`
  display: grid;
  grid-template-columns: ${({ $open }) => ($open ? "26rem" : "0rem")} 1fr;
  gap: ${({ $open }) => ($open ? "2rem" : "0")};
  transition: grid-template-columns 0.3s ease;
  align-items: start;
`;

export const Panel = styled.aside`
  overflow: hidden;
  background-color: var(--color-white);
  box-shadow: var(--shadow-sm);
  border-radius: var(--border-radius-lg);
  border-right: ${({ $open }) => ($open ? "1px solid var(--color-border)" : "none")};
  visibility: ${({ $open }) => ($open ? "visible" : "hidden")};
  transition: visibility 0.3s;
`;

export const Inner = styled.div`
  width: 26rem;
  box-sizing: border-box;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 3rem;
`;

export const Title = styled.p`
  font-size: 1.4rem;
  font-weight: 600;
  margin-bottom: 1.2rem;
`;

export const Group = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const RangeRow = styled.div`
  display: flex;
  gap: 0.8rem;
`;

export const LabelRange = styled.div`
  display: flex;
  flex-direction: column;
  font-size: 1.2rem;
`;

export const Input = styled.input`
  width: 100%;
  padding: 0.6rem 0.8rem;
  font-size: 1.3rem;
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius-sm);
  box-sizing: border-box;
  min-width: 0; /* da se dva inputa mogu skupiti u flexu */
`;

export const ResetButton = styled.button`
  width: 100%;
  padding: 0.7rem;
  font-weight: 600;
  font-size: 1.3rem;
  border: none;
  border-radius: var(--border-radius-sm);
  background-color: var(--color-grey-200);
  cursor: pointer;
  &:hover {
    opacity: 0.7;
  }
`;
