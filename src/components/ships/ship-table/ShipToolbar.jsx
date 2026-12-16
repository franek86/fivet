import styled from "styled-components";
import { SlidersHorizontal, Trash2, X } from "lucide-react";
import Sort from "../../ui/Sort.jsx";
import Button from "../../ui/Button.jsx";
import SearchBar from "../../SearchBar.jsx";

// Sorting options
export const sortOptions = [
  { value: "shipNameAsc", name: "Ship name (A-Z)", sortBy: "shipName", order: "asc" },
  { value: "shipNameDesc", name: "Ship name (Z-A)", sortBy: "shipName", order: "desc" },
  { value: "priceAsc", name: "Price: low to high", sortBy: "price", order: "asc" },
  { value: "priceDesc", name: "Price: hight to low", sortBy: "price", order: "desc" },
  { value: "newest", name: "Newest", sortBy: "createdAt", order: "desc" },
  { value: "oldest", name: "Oldest", sortBy: "createdAt", order: "asc" },
];

const ShipToolbar = ({ filters, setValue, selectedCount, openFilters, onOpenFilters, onDeleteSelected, patch }) => {
  /* sort */
  const currentSort = sortOptions.find((o) => o.sortBy === filters.sortBy && o.order === filters.order)?.value ?? "";

  const handleSortChange = (value) => {
    const opt = sortOptions.find((o) => o.value === value);
    if (!opt) return;
    patch({ sortBy: opt.sortBy, order: opt.order, page: 1 });
  };
  return (
    <Toolbar>
      <ToolbarLeft>
        <FilterButton onClick={onOpenFilters}>
          <span>Filters</span>
          {openFilters ? <X size={16} /> : <SlidersHorizontal size={16} />}
        </FilterButton>
        <SearchBar value={filters.search} onChange={(v) => setValue("search", v)} placeholder='Search vessels ...' />
      </ToolbarLeft>

      <ToolbarRight>
        <Sort items={sortOptions} value={currentSort} onChange={handleSortChange} />
        {selectedCount > 0 && (
          <>
            <Button $variation='danger' onClick={onDeleteSelected}>
              <Trash2 size={15} />
              Delete {selectedCount > 1 ? "items" : "item"}
            </Button>
            <SelectedCount>{selectedCount} selected</SelectedCount>
          </>
        )}
      </ToolbarRight>
    </Toolbar>
  );
};

export default ShipToolbar;

const Toolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
  min-height: 4.5rem;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const ToolbarLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;

  @media (max-width: 768px) {
    justify-content: space-between;
  }
`;

const ToolbarRight = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const FilterButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.7rem;

  height: 4rem;
  padding: 0 1.4rem;

  border: 1px solid var(--color-grey-300);
  border-radius: var(--border-radius-sm);
  background: var(--color-white);

  font-size: 1.3rem;
  font-weight: 600;
  color: var(--color-grey-700);

  cursor: pointer;
  transition:
    background 0.2s,
    border-color 0.2s;

  &:hover {
    background: var(--color-grey-100);
    border-color: var(--color-grey-400);
  }
`;

const SelectedCount = styled.span`
  font-size: 1.3rem;
  color: var(--color-grey-600);

  @media (max-width: 600px) {
    display: none;
  }
`;
