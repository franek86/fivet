import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import styled from "styled-components";

import { Search } from "lucide-react";

function SearchBar({ value, onChange, placeholder = "Search ..." }) {
  const [text, setText] = useState(value);
  const debounced = useDebouncedCallback(onChange, 400);

  return (
    <SearchWrap>
      <SearchInput
        type='text'
        name='search'
        placeholder={placeholder}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          debounced(e.target.value);
        }}
      />
      <SearchIcon />
    </SearchWrap>
  );
}

export default SearchBar;

const SearchWrap = styled.div`
  background-color: var(--color-white);
  border: 1px solid var(--color-border);
  width: 100%;
  position: relative;
  border-radius: var(--border-radius-sm);

  @media screen and (min-width: 640px) {
    width: 23rem;
  }
`;

const SearchIcon = styled(Search)`
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 4rem;
  border-radius: 50%;
  padding: 0.5rem;
  color: var(--color-text);
`;

const SearchInput = styled.input`
  background-color: var(--color-white);
  min-width: 100%;
  padding: 1rem 1.2rem;
  border: 1px solid var(--color-bg);
  border-radius: var(--border-radius-sm);
  color: var(--color-text);
  font-size: 1.25rem;
  font-weight: 500;

  &::placeholder {
    color: var(--color-text);
  }
`;
