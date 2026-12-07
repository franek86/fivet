import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import styled from "styled-components";
import { toast } from "react-toastify";
import { Anchor, MessageCircleMore, ShieldCheck } from "lucide-react";

import OwnerListHeader from "./OwnerListHeader.jsx";
import EmptyState from "../EmptyState.jsx";
import Pagination from "../Pagination.jsx";
import TablePlaceholder from "../ui/TablePlaceholder.jsx";
import EmtpyFilterState from "../ui/EmtpyFilterState.jsx";

import { useDebounce } from "../../hooks/useDebounce.js";
import { setClearSearch } from "../../slices/searchSlice.js";
import { getOwnerLists } from "../../services/apiUsers.js";
import { sendRequestToOwner } from "../../services/apiBrokerAssignment.js";

import { PAGE_SIZE } from "../../constants/index.js";

const DEFAULT_FILTERS = {
  page: 1,
  limit: PAGE_SIZE,
  sortBy: "createdAt",
  order: "desc",
};

const OwnerList = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const searchOwners = useSelector((state) => state.search.owners);
  const debouncedSearch = useDebounce(searchOwners, 500);

  //Local state
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [loadingOwnerId, setLoadingOwnerId] = useState(null);

  /* get all owners */
  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["owners", { ...filters, search: debouncedSearch }],
    queryFn: () => getOwnerLists({ ...filters, search: debouncedSearch }),
  });

  const sendRequestMutation = useMutation({
    mutationFn: sendRequestToOwner,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["owners"] });
      //queryClient.invalidateQueries({ queryKey: ["brokers"] });
      toast.success("Request sent to owner successfully");
      setLoadingOwnerId(null);
    },
    onError: () => {
      setLoadingOwnerId(null);
    },
  });

  /* Get status of requests */
  const getStatus = (owner) => {
    if (!owner.ownerRequestsReceived[0]?.status) return "NOT_CONNECTED";
    return owner.ownerRequestsReceived[0]?.status;
  };

  /* Handle chat click */
  const handleChatClick = () => {
    navigate("/broker/chat");
  };

  /* Current filters */
  const hasFilters = Boolean(debouncedSearch);

  /* Reset filters */
  const resetFilters = () => {
    dispatch(setClearSearch("owners"));
    setFilters(DEFAULT_FILTERS);
  };

  if (isLoading) return <TablePlaceholder count={6} />;

  if (!isLoading && data.owners?.length === 0 && !hasFilters) {
    return (
      <EmptyState message='No verified owner' icon={<Anchor />}>
        <p>Owners must by verifed by admin.</p>
      </EmptyState>
    );
  }

  return (
    <Container>
      {!isLoading && !isFetching && data?.owner?.length === 0 && hasFilters ? (
        <EmtpyFilterState title='No owners match in your filters' onHandleReset={resetFilters} />
      ) : (
        <>
          <OwnerListHeader data={data} />
          <OwnerListWrapper>
            {data.owners.map((owner) => {
              const status = getStatus(owner);

              return (
                <OwnerCard key={owner.id}>
                  <OwnerInfo>
                    <Avatar>
                      {owner.company?.logo ? (
                        <AvatarImage src={owner.company?.logo} alt={owner.fullName} />
                      ) : (
                        owner.fullName?.charAt(0).toUpperCase()
                      )}
                    </Avatar>

                    <Info>
                      <Name>{owner.fullName}</Name>

                      {owner.company && <Company>{owner.company?.name}</Company>}

                      <Location>
                        {owner.company?.city && owner.company?.country
                          ? `${owner.company?.city}, ${owner.company?.country}`
                          : owner.company?.country || "Location not available"}
                      </Location>

                      {status === "ACCEPTED" && <div className='status'>Request accepted</div>}
                    </Info>
                  </OwnerInfo>

                  <RightSide>
                    <Verification $verificationStatus={owner.ownerProfile?.verificationStatus}>
                      <StatusDot $verificationStatus={owner.ownerProfile?.verificationStatus} />
                      {owner.ownerProfile?.verificationStatus === "PENDING" ? (
                        <p>Waiting for admin approval.</p>
                      ) : (
                        <>
                          <ShieldCheck />
                          <div>USER {owner.ownerProfile?.verificationStatus}</div>
                        </>
                      )}
                    </Verification>

                    <Action>
                      {status === "PENDING" && (
                        <StatusButton $status='PENDING' disabled>
                          Request pending
                        </StatusButton>
                      )}
                      {status === "ACCEPTED" && (
                        <StatusButton $status='ACCEPTED' onClick={() => handleChatClick()}>
                          <MessageCircleMore size={16} /> Start chat
                        </StatusButton>
                      )}
                      {status === "REJECTED" && (
                        <StatusButton
                          $status='DECLINED'
                          onClick={() => {
                            setLoadingOwnerId(owner.id);
                            sendRequestMutation.mutate(owner.id);
                          }}
                          disabled={loadingOwnerId === owner.id}
                        >
                          {loadingOwnerId === owner.id ? "Sending..." : "Send again"}
                        </StatusButton>
                      )}
                      {status === "CANCELLED" && (
                        <Button
                          onClick={() => {
                            setLoadingOwnerId(owner.id);
                            sendRequestMutation.mutate(owner.id);
                          }}
                          disabled={loadingOwnerId === owner.id}
                        >
                          {loadingOwnerId === owner.id ? "Sending..." : "Send request"}
                        </Button>
                      )}
                      {status === "NOT_CONNECTED" && (
                        <Button
                          onClick={() => {
                            setLoadingOwnerId(owner.id);
                            sendRequestMutation.mutate(owner.id);
                          }}
                          disabled={loadingOwnerId === owner.id}
                        >
                          {loadingOwnerId === owner.id ? "Sending..." : "Send request"}
                        </Button>
                      )}
                    </Action>
                  </RightSide>
                </OwnerCard>
              );
            })}
          </OwnerListWrapper>
          <Pagination
            count={data?.meta?.total}
            page={data?.meta?.page}
            limit={data?.meta?.limit}
            totalPages={data?.meta?.totalPages}
            onPageChange={(page) =>
              setFilters((prev) => ({
                ...prev,
                page,
              }))
            }
          />
        </>
      )}
    </Container>
  );
};

export default OwnerList;

const Container = styled.div`
  width: 100%;
`;

const OwnerListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const OwnerCard = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;

  padding: 16px 18px;

  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: 12px;

  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &:hover {
    border-color: var(--color-border);
    box-shadow: var(--shadow-lg);
  }
`;

const OwnerInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
`;

const Avatar = styled.div`
  width: 46px;
  height: 46px;
  flex-shrink: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 50%;
  background: var(--color-border);

  color: var(--color-accent-600);
  font-size: 16px;
  font-weight: 700;
`;

const AvatarImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: inherit;
`;

const Info = styled.div`
  min-width: 0;

  .status {
    margin-top: 3px;
    font-size: 1.2rem;
    color: var(--color-success-600);
  }
`;

const Name = styled.div`
  color: var(--color-text);
  font-size: 15px;
  font-weight: 600;
`;

const Company = styled.div`
  margin-top: 3px;
  color: var(--color-text-muted);
  font-size: 13px;
`;

const Location = styled.div`
  margin-top: 3px;
  color: var(--color-text-muted);
  font-size: 12px;
`;

const RightSide = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
  flex-shrink: 0;
`;

const Verification = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;

  color: ${({ $verificationStatus }) => {
    switch ($verificationStatus) {
      case "VERIFIED":
        return "var(--color-success-600)";

      case "REJECTED":
        return "var(--color-danger-600)";

      case "SUSPENDED":
        return "var(--color-warning-600)";

      case "PENDING":
      default:
        return "var(--color-accent-600)";
    }
  }};
  font-size: 12px;
  font-weight: 600;
`;

const StatusDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: ${({ $verificationStatus }) => {
    switch ($verificationStatus) {
      case "VERIFIED":
        return "var(--color-success)";

      case "REJECTED":
        return "var(--color-danger)";

      case "SUSPENDED":
        return "var(--color-warning)";

      case "PENDING":
      default:
        return "var(--color-accent-600)";
    }
  }};
`;

const Action = styled.div`
  min-width: 130px;
  display: flex;
  justify-content: flex-end;
`;

const Button = styled.button`
  border: none;
  border-radius: 8px;

  padding: 9px 14px;

  background: var(--color-accent-600);
  color: var(--color-white);

  font-size: 13px;
  font-weight: 600;

  cursor: pointer;

  transition:
    opacity 0.2s ease,
    transform 0.2s ease;

  &:hover:not(:disabled) {
    opacity: 0.9;
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const StatusButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border: none;
  border-radius: 8px;
  padding: 9px 14px;

  font-size: 13px;
  font-weight: 600;

  cursor: default;

  background: ${({ $status }) => {
    switch ($status) {
      case "ACCEPTED":
        return "var(--color-success-600)";

      case "DECLINED":
        return "var(--color-danger-600)";

      case "REVOCED":
        return "var(--color-warning-600)";

      case "PENDING":
      default:
        return "var(--color-warning-600)";
    }
  }};

  color: ${({ $status }) => {
    switch ($status) {
      case "ACCEPTED":
        return "var(--color-success)";

      case "DECLINED":
        return "var(--color-danger)";

      case "REVOCED":
        return "var(--color-warning)";

      case "PENDING":
      default:
        return "var(--color-warning)";
    }
  }};

  cursor: pointer;
`;
