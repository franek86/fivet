import styled from "styled-components";
import SearchBar from "../SearchBar.jsx";

const OwnerListHeader = ({ filters, setValue, data }) => {
  return (
    <Header>
      <div>
        <div>
          <Title>Owners</Title>
          <Subtitle>Find verified owners and connect with them.</Subtitle>
        </div>
        <Count>{data.owners?.length} owners</Count>
      </div>
      <SearchBar value={filters.search} onChange={(v) => setValue("search", v)} placeholder='Owner search ...' />
    </Header>
  );
};

export default OwnerListHeader;

const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 2rem;
  font-weight: 700;
  color: var(--color-text);
`;

const Subtitle = styled.p`
  margin: 1rem 0;
  font-size: 1.4rem;
  color: var(--color-text-muted);
`;

const Count = styled.span`
  padding: 6px 10px;
  border-radius: 8px;
  background: var(--color-white);
  color: var(--color-text);
  font-size: 1.3rem;
  font-weight: 600;
`;
