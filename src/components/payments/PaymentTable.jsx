import styled from "styled-components";
import { CreditCard } from "lucide-react";

import EmptyState from "../EmptyState.jsx";
import EmptyFilterState from "../ui/EmtpyFilterState.jsx";
import Pagination from "../Pagination.jsx";
import CustomTable from "../ui/CustomTable.jsx";
import TablePlaceholder from "../ui/TablePlaceholder.jsx";
import PaymentColumn from "./PaymentColumn.jsx";
import SearchBar from "../SearchBar.jsx";
import Sort from "../ui/Sort.jsx";

import { useGetPayments } from "../../hooks/usePayments.js";
import { useSelectDeleteItem } from "../../hooks/useSelectDeleteItem.js";

import { PAGE_SIZE } from "../../constants/index.js";
import { useSideFilters } from "../../hooks/useSideFilters.js";

const DEFAULT_FILTERS = {
  search: "",
  status: "",
  dateFrom: undefined,
  dateTo: undefined,
  sort: "newest",
  limit: PAGE_SIZE,
  page: 1,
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

function PaymentTable() {
  const { filters, setValue, reset } = useSideFilters(DEFAULT_FILTERS);
  const { sort, ...rest } = filters;

  //has filters
  const hasFilters = Boolean(filters.search.trim() || filters.status || filters.dateFrom || filters.dateTo);

  // Fetch payments data from api
  const { data, isLoading, isError, isFetching } = useGetPayments({ ...rest, ...SORT[sort] });
  const totalCount = data?.meta?.total ?? 0;

  // Custom hook for selection and deletion
  const { selected, handleCheckboxChange } = useSelectDeleteItem(data?.payments);

  // Table columns configuration
  const tableColumns = [
    { header: "Email", accessor: "email" },
    { header: "Plan", accessor: "plan" },
    { header: "Price", accessor: "price" },
    { header: "Paid date", accessor: "paid-date" },
    { header: "End date", accessor: "end-date" },
    { header: "Status", accessor: "status" },
    { header: "Actions", accessor: "actions" },
  ];

  if (isLoading) return <TablePlaceholder count={filters.limit} />;

  if (!isLoading && data.payments.length === 0) {
    if (totalCount === 0 && !hasFilters) {
      return (
        <EmptyState message='No payments yet' icon={<CreditCard />}>
          <p>
            Your payment activity will appear here once you complete your first transaction. Keep everything organized and easy to track in
            one place.
          </p>
        </EmptyState>
      );
    }

    if (hasFilters) {
      return <EmptyFilterState title='No payment match in your filters' onHandleReset={reset} />;
    }
  }
  if (isError) return <div>Error</div>;

  const renderRow = (item) => <PaymentColumn key={item.id} data={item} selected={selected} onCheckboxChange={handleCheckboxChange} />;

  return (
    <>
      <Header>
        <SearchBar value={filters.search} onChange={(v) => setValue("search", v)} placeholder='Search payments ...' />
        <Sort items={sortItems} value={filters.sort} onChange={(v) => setValue("sort", v)} />
      </Header>
      {isFetching ? (
        <TablePlaceholder count={filters.limit} />
      ) : (
        <>
          <CustomTable columns={tableColumns} renderRow={renderRow} data={data.payments} />
        </>
      )}
      <Pagination count={data?.meta.total} totalPages={data?.meta.totalPages} page={filters.page} onChange={(v) => setValue("page", v)} />
    </>
  );
}

export default PaymentTable;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
`;
