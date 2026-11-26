import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Ship } from "lucide-react";

import Pagination from "../Pagination.jsx";
import TablePlaceholder from "../ui/TablePlaceholder.jsx";
import EmptyState from "../EmptyState.jsx";
import ShipToolbar from "./ship-table/ShipToolbar.jsx";
import ShipSelectedFilters from "./ship-table/ShipSelectedFilters.jsx";
import AppShip from "./AddShip.jsx";
import ShipList from "./ship-table/ShipList.jsx";
import EmtpyFilterState from "../ui/EmtpyFilterState.jsx";
import FilterPanel from "../filter-panel/filterPanel.jsx";

import { FilterLayout } from "../filter-panel/FilterPanel.styles.js";

import { useShips } from "../../hooks/ships/useShips.js";
import { useDeleteShip } from "../../hooks/ships/useDeleteShip.js";
import { useSelectDeleteItem } from "../../hooks/useSelectDeleteItem.js";
import { useAllShipType } from "../../hooks/useShipType.js";
import { useUser } from "../../hooks/useAuth.js";
import { useSideFilters } from "../../hooks/useSideFilters.js";

import { DEFAULT_FILTERS } from "../../constants/index.js";
import { setClearSearch } from "../../slices/searchSlice.js";

function ShipsTable() {
  //fetch ships type
  const { allShipType: shipTypes } = useAllShipType();

  //Gloabal state search vessels
  const dispatch = useDispatch();
  const { filters, toggleValue, setValue, reset } = useSideFilters(DEFAULT_FILTERS);

  //Filters
  const searchVessels = useSelector((state) => state.search.vessels);
  const sections = useMemo(
    () => [
      { key: "shipType", title: "Ship types", type: "group", options: shipTypes?.map((t) => ({ value: t.name, label: t.name })) ?? [] },
      { key: "isPublished", title: "Publish status", type: "checkbox", label: "Published" },
    ],
    [shipTypes],
  );

  const [openFilter, setOpenFilter] = useState(false);
  const [page, setPage] = useState(1);

  //Get user
  const { data: user } = useUser();

  //Fetch ships data using custom hook
  const { data, isLoading } = useShips({ ...filters, search: searchVessels });
  const ships = data?.ships;

  // Custom hook for selection and deletion
  const { mutate: deleteShip } = useDeleteShip();
  const { selected, handleSelectAll, handleCheckboxChange, handleDeleteSelected } = useSelectDeleteItem(ships, deleteShip);

  /* current filters  */
  const hasFilters =
    Boolean(filters.search) || filters.shipType.length > 0 || filters.minPrice !== undefined || filters.maxPrice !== undefined;

  /* Reset filter to default */
  const resetFilters = () => {
    reset();
    dispatch(setClearSearch("vessels"));
  };

  // Loading, error, and empty states
  if (isLoading) {
    return <TablePlaceholder count={6} />;
  }

  if (!isLoading && ships?.length === 0) {
    if (!hasFilters) {
      return <EmtpyFilterState title='No vessels match in your filters' onHandleReset={resetFilters} />;
    }

    return (
      <EmptyState message='No vessels yet' icon={<Ship />}>
        <p>
          There are no vessels to display right now. <br /> Create a vessel to get started.
        </p>
        <AppShip />
      </EmptyState>
    );
  }

  return (
    <>
      <ShipSelectedFilters filters={filters} />
      <ShipToolbar
        filterState={filters}
        selectedCount={selected.length}
        openFiltes={openFilter}
        onOpenFilters={() => setOpenFilter((o) => !o)}
        onDeleteSelected={handleDeleteSelected}
      />
      <Pagination
        count={data?.meta?.total}
        page={page}
        totalPages={data?.meta?.totalPages}
        limit={data?.meta?.limit}
        onPageChange={setPage}
      />
      <FilterLayout $open={openFilter}>
        <FilterPanel
          open={openFilter}
          sections={sections}
          filters={filters}
          onToggleValue={toggleValue}
          onSetValue={setValue}
          onReset={reset}
        />
        <ShipList ships={ships} selected={selected} user={user} onSelectAll={handleSelectAll} onSelect={handleCheckboxChange} />
      </FilterLayout>
    </>
  );
}

export default ShipsTable;
