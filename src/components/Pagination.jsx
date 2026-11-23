import styled from "styled-components";
import { ChevronLeft, ChevronRight } from "lucide-react";

function generatePagination(currentPage, totalPage) {
  const visiblePages = Math.min(5, totalPage);
  const startPage = Math.max(1, Math.min(currentPage - 2, totalPage - 5 + 1));

  const pages = Array.from({ length: visiblePages }, (_, index) => startPage + index);

  const pagination = [];

  if (startPage > 1) {
    pagination.push(1);
  }
  if (startPage > 2) {
    pagination.push("...");
  }
  pagination.push(...pages);

  const lastPage = Math.min(totalPage, startPage + visiblePages - 1);

  if (lastPage < totalPage) {
    pagination.push("...");
    pagination.push(totalPage);
  }

  return pagination;
}

function Pagination({ count, totalPages, page, onPageChange }) {
  const pages = generatePagination(page, totalPages);

  const nextPage = () => {
    if (page < totalPages) {
      onPageChange(page + 1);
    }
  };

  const prevPage = () => {
    if (page > 1) {
      onPageChange(page - 1);
    }
  };

  if (count <= totalPages) return null;
  return (
    <SytledSection>
      <SytledButton onClick={prevPage} disabled={page === 1}>
        <ChevronLeft size={16} />
      </SytledButton>

      {pages.map((p, index) => {
        if (p === "...") {
          return <span key={index}>...</span>;
        }
        return (
          <StyledNumber $active={p === page} onClick={() => onPageChange(p)}>
            {p}
          </StyledNumber>
        );
      })}

      <SytledButton onClick={nextPage} disabled={page === totalPages}>
        <ChevronRight size={16} />
      </SytledButton>
    </SytledSection>
  );
}

export default Pagination;

const SytledSection = styled.section`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 1rem;
`;

const SytledButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  background-color: var(--color-accent);
  font-size: 1.25rem;
  font-weight: 600;
  padding: 10px 12px;
  color: var(--color-white);
  border-radius: var(--border-radius-sm);

  &:hover {
    background-color: var(--color-accent-600);
  }

  &:disabled {
    background: var(--color-grey-200);
    color: var(--color-text-muted);
  }
`;

const StyledNumber = styled.button`
  background-color: ${({ $active }) => ($active ? "var(--color-accent-600)" : "var(--color-accent)")};
  font-size: 1.25rem;
  line-height: 1.2;
  color: var(--color-white);
  padding: 10px 12px;
  border-radius: var(--border-radius-sm);
  border: none;

  &:hover {
    background-color: var(--color-accent-600);
  }
`;

const P = styled.p`
  font-size: 1.25rem;
  & span {
    font-weight: 600;
  }
`;
