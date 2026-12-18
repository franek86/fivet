import { AlertCircle, CalendarDays, Heart, Ship } from "lucide-react";
import styled from "styled-components";

import Pagination from "../../components/Pagination.jsx";
import Title from "../../components/ui/Title.jsx";
import Sort from "../../components/ui/Sort.jsx";

import { useFavorites } from "../../hooks/useFavorites.js";
import { formatedPrice } from "../../utils/formattedPrice.js";
import { useSideFilters } from "../../hooks/useSideFilters.js";
import { PAGE_SIZE } from "../../constants/index.js";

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
const sortItems = [
  { value: "newest", name: "Newest" },
  { value: "oldest", name: "Oldest" },
];

function MyFavorites() {
  const { filters, setValue } = useSideFilters(DEFAULT_FILTERS);
  const { sort, ...rest } = filters;
  const { data, isLoading, isFetching, isError, error, refetch } = useFavorites({ ...rest, ...SORT[sort] });

  const favorites = data?.data ?? [];

  return (
    <Page>
      <PageHeader>
        <div>
          <Title tag='h1'>My Favorites</Title>
          <Title tag='h6'>Vessels you saved, all in one place.</Title>
        </div>
        <Counter>
          <Heart size={16} fill='currentColor' />
          {data?.meta.total ?? 0} saved
        </Counter>
      </PageHeader>

      <Toolbar>
        <StatusMessage role='status'>{isFetching && !isLoading ? "Updating..." : `${favorites.length} on this page`}</StatusMessage>
        <Sort items={sortItems} value={filters.sort} onChange={(v) => setValue("sort", v)} />
      </Toolbar>

      {isLoading && (
        <Grid>
          {Array.from({ length: 4 }, (_, index) => (
            <SkeletonCard key={index}>
              <SkeletonImage />
              <SkeletonBody>
                <SkeletonLine $width='70%' />
                <SkeletonLine $width='45%' />
                <SkeletonLine $width='55%' />
              </SkeletonBody>
            </SkeletonCard>
          ))}
        </Grid>
      )}

      {!isLoading && isError && (
        <StateBox>
          <StateIcon>
            <AlertCircle size={24} />
          </StateIcon>
          <StateTitle>Could not load favorites</StateTitle>
          <StateText>{error?.message || "Please try again in a moment."}</StateText>
          <RetryButton onClick={() => refetch()}>Try again</RetryButton>
        </StateBox>
      )}

      {!isLoading && !isError && favorites.length === 0 && (
        <StateBox>
          <StateIcon>
            <Heart size={24} />
          </StateIcon>
          <StateTitle>No favorites yet</StateTitle>
          <StateText>Save a vessel to see it here.</StateText>
        </StateBox>
      )}

      {!isLoading && !isError && favorites.length > 0 && (
        <>
          <Grid $isFetching={isFetching}>
            {favorites.map((favorite) => {
              const ship = favorite.ship ?? {};

              return (
                <Card key={favorite.id}>
                  <ImageWrap>
                    {ship.mainImage ? (
                      <Image src={ship.mainImage} alt={ship.mainImageAlt || ship.shipName || "Vessel"} />
                    ) : (
                      <ImagePlaceholder>
                        <Ship size={28} />
                        <span>No image</span>
                      </ImagePlaceholder>
                    )}
                    {ship.shipType?.name && <TypeBadge>{ship.shipType.name}</TypeBadge>}
                  </ImageWrap>

                  <CardBody>
                    <CardTitle>{ship.shipName || "Untitled vessel"}</CardTitle>
                    <MetaRow>
                      <span>{ship.buildYear ?? "—"}</span>
                      <span>
                        <CalendarDays size={14} />
                        Saved {formatDate(favorite.createdAt)}
                      </span>
                    </MetaRow>
                    <PriceRow>
                      <PriceLabel>Asking price</PriceLabel>
                      <Price>{formatedPrice(ship.price, ship.currency)}</Price>
                    </PriceRow>
                  </CardBody>
                </Card>
              );
            })}
          </Grid>

          <Pagination
            count={data?.meta.total}
            totalPages={data?.meta.totalPages}
            page={filters.page}
            onChange={(p) => setValue("page", p)}
          />
        </>
      )}
    </Page>
  );
}

export default MyFavorites;

const Page = styled.section`
  width: 100%;

  margin: 0 auto;
`;

const PageHeader = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const Counter = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.85rem;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: var(--color-white);
  color: var(--color-text-muted);
  font-size: 1.2rem;
  font-weight: 600;

  svg {
    color: var(--color-danger-600);
  }
`;

const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.85rem 1rem;
  margin-bottom: 1.25rem;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius-lg);
`;

const StatusMessage = styled.p`
  color: var(--color-text-muted);
  font-size: 1.2rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
  gap: 1.25rem;
  opacity: ${({ $isFetching }) => ($isFetching ? 0.65 : 1)};
  transition: opacity 0.2s ease;
`;

const Card = styled.article`
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-sm);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-md);
  }
`;

const ImageWrap = styled.div`
  position: relative;
  height: 180px;
  background: var(--color-grey-200);
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const ImagePlaceholder = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  height: 100%;
  color: var(--color-text-muted);
  font-size: 0.8rem;
`;

const TypeBadge = styled.span`
  position: absolute;
  top: 0.85rem;
  left: 0.85rem;
  max-width: calc(100% - 1.7rem);
  overflow: hidden;
  padding: 0.35rem 0.65rem;
  border-radius: 999px;
  background: var(--color-white);
  color: var(--color-text);
  font-size: 0.75rem;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const CardBody = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.85rem;
  padding: 1.15rem;
`;

const CardTitle = styled.h2`
  color: var(--color-text);
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1.3;
`;

const MetaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem 0.85rem;
  color: var(--color-text-muted);
  font-size: 0.8rem;

  span {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
  }
`;

const PriceRow = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.75rem;
  margin-top: auto;
  padding-top: 0.85rem;
  border-top: 1px solid var(--color-border);
`;

const PriceLabel = styled.span`
  color: var(--color-text-muted);
  font-size: 0.75rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`;

const Price = styled.strong`
  color: var(--color-text);
  font-size: 1rem;
`;

const SkeletonCard = styled.div`
  overflow: hidden;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius-lg);
`;

const SkeletonImage = styled.div`
  height: 180px;
  background: var(--linear-gradient);
  background-size: 400% 100%;
  animation: shimmer-animation 1.35s infinite ease-in-out;
`;

const SkeletonBody = styled.div`
  display: grid;
  gap: 0.9rem;
  padding: 1.15rem;
`;

const SkeletonLine = styled.div`
  width: ${({ $width }) => $width ?? "100%"};
  height: 14px;
  border-radius: var(--border-radius-sm);
  background: var(--linear-gradient);
  background-size: 400% 100%;
  animation: shimmer-animation 1.35s infinite ease-in-out;
`;

const StateBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  min-height: 320px;
  padding: 2rem;
  background: var(--color-white);
  border: 1px dashed var(--color-border);
  border-radius: var(--border-radius-lg);
  text-align: center;
`;

const StateIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  margin-bottom: 0.4rem;
  border-radius: 50%;
  background: var(--color-grey-200);
  color: var(--color-accent-600);
`;

const StateTitle = styled.h2`
  color: var(--color-text);
  font-size: 1.4rem;
  font-weight: 600;
`;

const StateText = styled.p`
  max-width: 320px;
  color: var(--color-text-muted);
  font-size: 1.25rem;
`;

const RetryButton = styled.button`
  margin-top: 0.5rem;
  padding: 0.55rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius-sm);
  background: var(--color-white);
  color: var(--color-text);
  font: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: var(--color-grey-200);
  }
`;
