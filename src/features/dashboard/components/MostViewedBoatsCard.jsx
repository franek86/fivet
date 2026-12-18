import { Eye, Ship } from "lucide-react";
import styled from "styled-components";

import { getBoatDetailsPath } from "../dashboard.constants.js";
import { FocusLink } from "../dashboard.styles.js";
import DashboardCard from "./DashboardCard.jsx";

function MostViewedBoatsCard({ boats, role, isLoading, isError, onRetry }) {
  return (
    <DashboardCard
      title='Most view vessels'
      hint='Number of views per ad'
      isLoading={isLoading}
      isError={isError}
      isEmpty={!boats?.length}
      emptyMessage='No vessels for now'
      skeletonCount={3}
      onRetry={onRetry}
    >
      <List>
        {boats.map((boat) => (
          <Row key={boat.id}>
            <BoatLink to={getBoatDetailsPath(role, boat.id)} aria-label={`${boat.title}, ${boat.totalViews} views`}>
              {boat.mainImage ? (
                <Thumb src={boat.mainImage} alt={boat.title} />
              ) : (
                <ThumbFallback aria-hidden='true'>
                  <Ship size={18} />
                </ThumbFallback>
              )}
              <Title title={boat.title}>{boat.title}</Title>
              <Views>
                <Eye size={15} aria-hidden='true' />
                {boat.totalViews}
              </Views>
            </BoatLink>
          </Row>
        ))}
      </List>
    </DashboardCard>
  );
}

export default MostViewedBoatsCard;

const List = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
`;

const Row = styled.li`
  border-bottom: 1px solid var(--color-border);

  &:last-child {
    border-bottom: none;
  }
`;

const BoatLink = styled(FocusLink)`
  display: grid;
  grid-template-columns: 4.8rem minmax(0, 1fr) auto;
  align-items: center;
  gap: 1.2rem;
  padding: 1.2rem 0;
  color: var(--color-text);
  text-decoration: none;

  &:hover {
    background-color: var(--color-grey-200);
  }
`;

const Thumb = styled.img`
  width: 4.8rem;
  height: 4.8rem;
  border-radius: var(--border-radius-md);
  object-fit: cover;
  background-color: var(--color-grey-200);
`;

const ThumbFallback = styled.span`
  display: grid;
  place-items: center;
  width: 4.8rem;
  height: 4.8rem;
  border-radius: var(--border-radius-md);
  background-color: var(--color-grey-200);
  color: var(--color-text-muted);
`;

const Title = styled.span`
  display: block;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 1.4rem;
  font-weight: 600;
`;

const Views = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: var(--color-accent-600);
  font-size: 1.3rem;
  font-weight: 600;
  white-space: nowrap;
`;
