import styled from "styled-components";

import EmptyState from "../EmptyState.jsx";
import Pagination from "../Pagination.jsx";
import Spinner from "../Spinner.jsx";
import CustomTable from "../ui/CustomTable.jsx";
import TablePlaceholder from "../ui/TablePlaceholder.jsx";
import PaymentColumn from "./PaymentColumn.jsx";
import Checkbox from "../ui/Checkbox.jsx";
import Button from "../ui/Button.jsx";

import { useGetPayments } from "../../hooks/usePayments.js";
import { useSelectDeleteItem } from "../../hooks/useSelectDeleteItem.js";
import { CreditCard, Trash2 } from "lucide-react";
import { useState } from "react";
import { PAGE_SIZE } from "../../constants/index.js";

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 2.8rem;
`;

const DEFAULT_FILTERS = {
  search: "",
  status: "",
  dateFrom: undefined,
  dateTo: undefined,
  page: 1,
  limit: PAGE_SIZE,
  sortBy: "createdAt",
  order: "desc",
};

function PaymentTable() {
  const [page, setPage] = useState(1);
  const filters = useState(DEFAULT_FILTERS);

  // Fetch payments data from api
  const { data, isLoading, isError, isFetching } = useGetPayments(filters);

  // Custom hook for selection and deletion
  const { selected, handleSelectAll, handleCheckboxChange, handleDeleteSelected } = useSelectDeleteItem(data?.payments);

  // Table columns configuration
  const tableColumns = [
    {
      header: (
        <Checkbox
          checked={selected?.length > 0 && selected?.length === data?.payments?.length}
          onChange={(checked) => handleSelectAll(checked)}
        />
      ),
      accessor: "delete row",
      style: "hidden-table-sm",
    },
    { header: "Email", accessor: "email" },
    { header: "Plan", accessor: "plan" },
    { header: "Price", accessor: "price" },
    { header: "Paid date", accessor: "paid-date" },
    { header: "End date", accessor: "end-date" },
    { header: "Status", accessor: "status" },
    { header: "Actions", accessor: "actions" },
  ];

  if (isLoading) return <Spinner />;
  if (data.payments.length < 1)
    return (
      <EmptyState message='No payments yet' icon={<CreditCard />}>
        <p>
          Your payment activity will appear here once you complete your first transaction. Keep everything organized and easy to track in
          one place.
        </p>
      </EmptyState>
    );
  if (isError) return <div>Error</div>;

  const renderRow = (item) => <PaymentColumn key={item.id} data={item} selected={selected} onCheckboxChange={handleCheckboxChange} />;

  return (
    <>
      <Header>
        {selected.length > 0 && (
          <div>
            <Button $variation='danger' onClick={handleDeleteSelected} className='flex items-center gap-2'>
              <Trash2 size={14} />
              <div>
                Delete {selected.length} item
                {selected.length > 1 ? "s" : ""}
              </div>
            </Button>
          </div>
        )}
      </Header>
      {isFetching ? (
        <TablePlaceholder count={6} />
      ) : (
        <>
          <CustomTable columns={tableColumns} renderRow={renderRow} data={data.payments} />
        </>
      )}
      <Pagination count={data?.meta.total} totalPages={data?.meta.totalPages} page={page} onChange={setPage} />
    </>
  );
}

export default PaymentTable;
