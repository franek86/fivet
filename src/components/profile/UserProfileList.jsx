import { useMemo, useState } from "react";
import styled from "styled-components";
import { useDispatch } from "react-redux";
import { Link } from "react-router";
import { BadgeCheck, CalendarClock, Crown, Eye, Pencil, SlidersHorizontal, Trash2, UserRound, X } from "lucide-react";

import Modal from "../Modal.jsx";
import ConfirmDialog from "../ConfirmDialog.jsx";
import Button from "../ui/Button.jsx";
import Dropdown from "../ui/Dropdown.jsx";
import Pagination from "../Pagination.jsx";
import VerificationSelect from "./VerificationSelect.jsx";
import Sort from "../ui/Sort.jsx";
import FilterPanel from "../filter-panel/FilterPanel.jsx";
import SearchBar from "../SearchBar.jsx";
import TablePlaceholder from "../ui/TablePlaceholder.jsx";
import EmtpyFilterState from "../ui/EmtpyFilterState.jsx";

import { FilterLayout } from "../filter-panel/FilterPanel.styles.js";
import { customFormatDate } from "../../utils/formatDate.js";
import { closeModalByName, openModalByName } from "../../slices/modalSlice.js";

import { useDeleteUserProfile, useGetUserProfile, useUpdateUserProfileVerification } from "../../hooks/useProfile.js";
import { useSideFilters } from "../../hooks/useSideFilters.js";

const DEFAULT_FILTERS = {
  plan: [],
  role: [],
  isActive: undefined,
  search: "",
  sortBy: "createdAt",
  order: "desc",
};

const SORT = {
  newest: { sortBy: "createdAt", order: "desc" },
  oldest: { sortBy: "createdAt", order: "asc" },
  nameAsc: { sortBy: "fullName", order: "asc" },
  nameDesc: { sortBy: "fullName", order: "desc" },
  lastLogin: { sortBy: "lastLogin", order: "desc" },
};

const planFilters = [
  { label: "Standard", value: "STANDARD" },
  { label: "Premium", value: "PREMIUM" },
];

const roleFilters = [
  { label: "Broker", value: "BROKER" },
  { label: "Owner", value: "OWNER" },
  { label: "Buyer", value: "BUYER" },
];

const sortOptions = [
  { value: "newest", name: "Newest", sortBy: "createdAt", order: "desc" },
  { value: "oldest", name: "Oldest", sortBy: "createdAt", order: "asc" },
  { value: "nameAsc", name: "Name (A-Z)", sortBy: "fullName", order: "asc" },
  { value: "nameDesc", name: "Name (Z-A)", sortBy: "fullName", order: "desc" },
  { value: "lastLogin", name: "Last login", sortBy: "lastLogin", order: "desc" },
];

function UserProfileList() {
  const [openFilter, setOpenFilter] = useState(false);
  const { filters, toggleValue, setValue, reset, patch } = useSideFilters(DEFAULT_FILTERS);
  const { sort, ...rest } = filters;

  //Filters
  const sections = useMemo(() => [
    { key: "plan", title: "Subscription plan", type: "group", options: planFilters },
    { key: "role", title: "User role", type: "group", options: roleFilters },
    { key: "isActive", title: "Online users", type: "checkbox", label: "Online" },
    { fromKey: "createdFrom", toKey: "createdTo", title: "Date", type: "dateRange" },
  ]);

  const { data, isLoading, isFetching } = useGetUserProfile({ ...rest, ...SORT[sort] });

  const { mutate: updateVerification } = useUpdateUserProfileVerification();
  const { mutate } = useDeleteUserProfile();
  const dispatch = useDispatch();

  const handleVerificationChange = (userId, verificationStatus) => {
    updateVerification({
      userId,
      verificationStatus,
    });
  };

  if (isLoading) return <TablePlaceholder count={filters.limit} />;

  return (
    <Page>
      <Header>
        <div className='header-row'>
          <Pill onClick={() => setOpenFilter((o) => !o)}>Filters {openFilter ? <X size={16} /> : <SlidersHorizontal size={16} />}</Pill>
          <SearchBar value={filters.search} onChange={(v) => setValue("search", v)} placeholder='Search users ...' />
        </div>

        <Sort items={sortOptions} value={filters.sort} onChange={(v) => setValue("sort", v)} />
      </Header>

      <FilterLayout $open={openFilter}>
        <FilterPanel
          open={openFilter}
          sections={sections}
          filters={filters}
          onToggleValue={toggleValue}
          onSetValue={setValue}
          onReset={reset}
        />
        {!isLoading && !isFetching && data?.users?.length === 0 ? (
          <EmtpyFilterState title='No vessels match in your filters' onHandleReset={reset} />
        ) : (
          <>
            <TableCard>
              <Pill>{data?.users?.length} users</Pill>
              <TableHeader>
                <HeaderCell>User</HeaderCell>
                <HeaderCell>Email</HeaderCell>
                <HeaderCell>Created at</HeaderCell>
                <HeaderCell>Status</HeaderCell>
                <HeaderCell>Verification</HeaderCell>
                <HeaderCell />
              </TableHeader>

              <UserRows>
                {data?.users?.map((user) => {
                  return (
                    <UserRow key={user.id}>
                      <UserCell>
                        <AvatarWrapper>
                          {user.avatar ? <Avatar src={user.avatar} alt={user.fullName} /> : <UserRound />}

                          <StatusDot $online={user.online} />
                        </AvatarWrapper>

                        <UserInfo>
                          <UserName>
                            {user.fullName}
                            {user?.subscription[0]?.plan === "PREMIUM" && <Crown size={22} fill='gold' />}
                            {user?.subscription[0]?.plan === "STANDARD" && (
                              <BadgeCheck size={24} color='var(--color-white)' fill='var(--color-success-600)' />
                            )}
                          </UserName>
                        </UserInfo>
                      </UserCell>

                      {/* Email */}
                      <EmailCell>
                        <UserEmail>{user.email}</UserEmail>
                      </EmailCell>

                      <CreatedCell>
                        <CalendarClock size={14} />
                        {customFormatDate(user.createdAt)}
                      </CreatedCell>

                      <StatusCell>
                        <StatusBadge $online={user.online}>
                          <StatusIndicator $online={user.online} />
                          {user.online ? "Online" : "Offline"}
                        </StatusBadge>
                      </StatusCell>

                      <VerificationCell>
                        <VerificationSelect
                          value={user.brokerProfile?.verificationStatus ?? user.ownerProfile?.verificationStatus ?? "PENDING"}
                          onChange={(status) => handleVerificationChange(user.id, status)}
                          //isLoading={updateVerification.isPending && updateVerification.variables?.userId === user.id}
                        />
                      </VerificationCell>

                      <Dropdown>
                        <Button $variation='icon'>
                          <Link to={`${user.id}`}>
                            <ButtonInner>
                              <Eye size={16} />
                              <p>View</p>
                            </ButtonInner>
                          </Link>
                        </Button>
                        <Button $variation='icon'>
                          <Link to={`edit/${user.id}`}>
                            <ButtonInner>
                              <Pencil size={16} />
                              <p>Edit</p>
                            </ButtonInner>
                          </Link>
                        </Button>
                        <Button $variation='icon' onClick={() => dispatch(openModalByName(user.id))}>
                          <Trash2 size={16} />
                          <p>Delete</p>
                        </Button>
                      </Dropdown>

                      <Modal name={user.id} onClose={() => dispatch(closeModalByName())}>
                        <ConfirmDialog
                          itemName={user.fullName}
                          onConfirm={() => mutate(user.id)}
                          onCloseModal={() => dispatch(closeModalByName())}
                        />
                      </Modal>
                    </UserRow>
                  );
                })}
              </UserRows>
            </TableCard>

            <Pagination
              count={data?.meta.total}
              page={filters.page}
              totalPages={data?.meta.totalPages}
              onPageChange={(p) => setValue("page", p)}
            />
          </>
        )}
        ;
      </FilterLayout>
    </Page>
  );
}

const Page = styled.main`
  min-height: 100vh;
  color: var(--text-color);
`;

const ButtonInner = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const Header = styled.header`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 2rem;

  .header-row {
    display: flex;
    gap: 1rem;
  }

  @media (max-width: 640px) {
    align-items: flex-start;
    margin-bottom: 18px;
  }
`;

const Pill = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 7px 12px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-white);
  color: var(--color-text);
  font-size: 1.3rem;
  font-weight: 600;
  cursor: pointer;
`;

const TableCard = styled.div`
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 14px;
  background: var(--color-white);
  box-shadow: var(--box-shadow-md);

  @media (max-width: 850px) {
    overflow-x: auto;
  }
`;

const TableHeader = styled.div`
  display: grid;
  grid-template-columns:
    minmax(210px, 1.4fr)
    minmax(200px, 1.4fr)
    minmax(130px, 0.9fr)
    minmax(100px, 0.7fr)
    minmax(125px, 0.8fr)
    minmax(90px, 0.5fr);

  align-items: center;
  min-height: 48px;
  padding: 0 20px;
  border-bottom: 1px solid var(--color-border);

  @media (max-width: 1200px) {
    grid-template-columns:
      minmax(190px, 1.5fr)
      minmax(160px, 1.2fr)
      minmax(120px, 0.9fr)
      minmax(100px, 0.8fr)
      minmax(110px, 0fr)
      0px;
  }

  @media (max-width: 760px) {
    display: none;
  }
`;

const HeaderCell = styled.div`
  color: var(--color-text);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
`;

const UserRows = styled.div``;

const UserRow = styled.div`
  display: grid;
  grid-template-columns:
    minmax(210px, 1.4fr)
    minmax(200px, 1.4fr)
    minmax(130px, 0.9fr)
    minmax(100px, 0.7fr)
    minmax(125px, 0.8fr)
    minmax(90px, 0.5fr);

  align-items: center;
  min-height: 78px;
  padding: 10px 20px;
  border-bottom: 1px solid var(--color-border);
  transition: background 0.15s ease;

  &:last-child {
    border-bottom: 0;
  }

  &:hover {
    background: var(--color-bg);
  }

  @media (max-width: 1200px) {
    grid-template-columns:
      minmax(190px, 1.5fr)
      minmax(160px, 1.2fr)
      minmax(120px, 0.9fr)
      minmax(100px, 0.8fr)
      minmax(110px, 0fr)
      0px;

    padding-left: 16px;
    padding-right: 16px;
  }

  /*
    Mobile:
    Convert the entire row into a card.
  */
  @media (max-width: 760px) {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 0;
    min-height: 0;
    margin: 12px;
    padding: 18px;
    border: 1px solid var(--color-border);
    border-radius: 12px;
    background: var(--color-white);

    &:last-child {
      border-bottom: 1px solid var(--color-border);
    }

    &:hover {
      background: var(--color-white);
      box-shadow: var(--box-shadow-md);
    }
  }

  @media (max-width: 480px) {
    display: flex;
    flex-direction: column;
    align-items: baseline;
    gap: 0.7rem;
    margin: 10px;
    padding: 16px;
    border-radius: 11px;
  }
`;

const UserCell = styled.div`
  display: flex;
  align-items: center;
  min-width: 0;
  gap: 12px;

  @media (max-width: 760px) {
    grid-column: 1 / -1;
    width: 100%;
    border-bottom: 1px solid var(--color-border);
  }
`;

const AvatarWrapper = styled.div`
  position: relative;
  /* width: 42px;
  height: 42px; */
  flex-shrink: 0;
`;

const Avatar = styled.img`
  width: 42px;
  height: 42px;
  border-radius: 50%;
  object-fit: cover;
`;

const StatusDot = styled.span`
  position: absolute;
  right: -1px;
  bottom: 1px;
  width: 10px;
  height: 10px;
  border: 2px solid white;
  border-radius: 50%;
  background: ${({ $online }) => ($online ? "var(--color-success-600)" : "var(--color-danger-600)")};
`;

const UserInfo = styled.div`
  min-width: 0;
`;

const UserName = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 3px;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
`;

const UserEmail = styled.div`
  max-width: 180px;
  overflow: hidden;
  color: var(--color-text);
  font-size: 12px;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const EmailCell = styled.div`
  color: var(--color-text);
  font-size: 13px;
  white-space: nowrap;
  min-width: 0;

  @media (max-width: 760px) {
    grid-column: 1 / -1;
    padding-top: 15px;
  }
`;

const CreatedCell = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  color: var(--color-text);
  font-size: 13px;
`;

const StatusCell = styled.div`
  @media (max-width: 1200px) {
    display: none;
    padding-top: 14px;
  }
`;

const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 9px;
  border-radius: 999px;
  background: ${({ $online }) => ($online ? "var(--color-success-600)" : "var(--color-grey-200)")};
  color: ${({ $online }) => ($online ? "var(--color-white)" : "var(--color-text)")};
  font-size: 12px;
  font-weight: 600;
`;

const StatusIndicator = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({ $online }) => ($online ? "var(--color-success)" : "var(--color-danger-600)")};
`;

const VerificationCell = styled.div``;

export default UserProfileList;
