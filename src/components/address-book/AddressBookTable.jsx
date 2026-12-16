/**
 * Third-party libraries
 */
import { Contact, Trash2 } from "lucide-react";
import styled from "styled-components";

/**
 * Custom Hooks
 */
import { useDeleteAddressBook, useGetAddressBook } from "../../hooks/useAddressBook.js";
import { useSelectDeleteItem } from "../../hooks/useSelectDeleteItem.js";

/**
 * UI Components
 */
import Sort from "../ui/Sort.jsx";
import EmptyFilterState from "../ui/EmtpyFilterState.jsx";
import AddressBookColumn from "./AddressBookColumn.jsx";
import CustomTable from "../ui/CustomTable.jsx";
import TablePlaceholder from "../ui/TablePlaceholder.jsx";
import EmptyState from "../EmptyState.jsx";
import Button from "../ui/Button.jsx";
import Checkbox from "../ui/Checkbox.jsx";
import Pagination from "../Pagination.jsx";
import SearchBar from "../SearchBar.jsx";

import { PAGE_SIZE } from "../../constants/index.js";
import { useSideFilters } from "../../hooks/useSideFilters.js";

//Const
const DEFAULT_FILTERS = {
  page: 1,
  limit: PAGE_SIZE,
  search: "",
  sort: "newest",
};
const SORT = {
  newest: { sortBy: "createdAt", order: "desc" },
  oldest: { sortBy: "createdAt", order: "asc" },
};

//Sort
const sortItems = [
  { value: "newest", name: "Newest" },
  { value: "oldest", name: "Oldest" },
];

function AddressBookTable() {
  const { filters, setValue, reset } = useSideFilters(DEFAULT_FILTERS);
  const { sort, ...rest } = filters;

  const { data, isLoading, isFetching } = useGetAddressBook({ ...rest, ...SORT[sort] });
  const addresses = data?.address ?? [];
  const totalCount = data?.meta?.total ?? 0;

  const { mutate } = useDeleteAddressBook();

  const { selected, handleSelectAll, handleCheckboxChange, handleDeleteSelected } = useSelectDeleteItem(data?.address, mutate);

  const hasFilters = filters.search.trim() !== "";

  const tableColumns = [
    {
      header: (
        <Checkbox
          checked={selected?.length > 0 && selected?.length === addresses?.length}
          onChange={(checked) => handleSelectAll(checked)}
        />
      ),
      accessor: "delete row",
      style: "hidden-table-sm",
    },
    { header: "Name", accessor: "name" },
    { header: "Type", accessor: "type", style: "hidden-table-sm" },
    { header: "Email", accessor: "Email" },
    { header: "Mobile number", accessor: "mobile" },
    { header: "Actions", accessor: "actions" },
  ];

  if (isLoading) return <TablePlaceholder count={filters.limit} />;

  const renderRow = (item) => (
    <AddressBookColumn key={item.id} addressBook={item} selectedAddress={selected} onCheckboxChange={handleCheckboxChange} />
  );

  if (!isLoading && addresses.length === 0) {
    if (totalCount === 0 && !hasFilters) {
      return (
        <EmptyState message='Your address book is empty.' icon={<Contact />}>
          <p>Save trusted owners, brokers, and business contacts here for quick access and easier communication.</p>
        </EmptyState>
      );
    }

    if (hasFilters) {
      return <EmptyFilterState title='No address book match in your filters' onHandleReset={reset} />;
    }
  }
  return (
    <>
      <Header>
        <SearchBar value={filters.search} onChange={(v) => setValue("search", v)} placeholder='Search address book...' />

        <div className='header-row'>
          <Sort items={sortItems} value={filters.sort} onChange={(v) => setValue("sort", v)} />
          {selected.length > 0 && (
            <div>
              <Button $variation='danger' onClick={handleDeleteSelected}>
                <Trash2 size={14} />
                <div>
                  Delete {selected.length} item
                  {selected.length > 1 ? "s" : ""}
                </div>
              </Button>
            </div>
          )}
        </div>
      </Header>
      <Container>
        {isFetching ? (
          <TablePlaceholder count={filters.limit} />
        ) : (
          <CustomTable columns={tableColumns} renderRow={renderRow} data={addresses} />
        )}

        <Pagination count={data?.meta.total} totalPages={data?.meta.totalPages} page={filters.page} onChange={(p) => setValue("page", p)} />
      </Container>
    </>
  );
}

export default AddressBookTable;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: start;
  margin-top: 1rem;
`;

const Header = styled.header`
  display: flex;
  justify-content: space-between;

  .header-row {
    display: flex;
    gap: 1rem;
  }
`;
