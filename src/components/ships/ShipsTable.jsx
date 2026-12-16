import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { Ship } from "lucide-react";

import Pagination from "../Pagination.jsx";
import TablePlaceholder from "../ui/TablePlaceholder.jsx";
import EmptyState from "../EmptyState.jsx";
import ShipToolbar from "./ship-table/ShipToolbar.jsx";
import ShipSelectedFilters from "./ship-table/ShipSelectedFilters.jsx";
import AppShip from "./AddShip.jsx";
import ShipList from "./ship-table/ShipList.jsx";
import EmtpyFilterState from "../ui/EmtpyFilterState.jsx";

import { FilterLayout } from "../filter-panel/FilterPanel.styles.js";

import { useShipMinMaxPrice, useShips } from "../../hooks/ships/useShips.js";
import { useDeleteShip } from "../../hooks/ships/useDeleteShip.js";
import { useSelectDeleteItem } from "../../hooks/useSelectDeleteItem.js";
import { useAllShipType } from "../../hooks/useShipType.js";
import { useUser } from "../../hooks/useAuth.js";
import { useSideFilters } from "../../hooks/useSideFilters.js";

import FilterPanel from "../filter-panel/FilterPanel.jsx";
import { DEFAULT_FILTERS } from "../../constants/index.js";

function ShipsTable() {
  //fetch ships type
  const { allShipType: shipTypes } = useAllShipType();

  //fetch min and max ships price
  const { data: bounds } = useShipMinMaxPrice();

  //Gloabal state search vessels
  const { filters, toggleValue, setValue, reset, patch } = useSideFilters(DEFAULT_FILTERS);
  const { sort, ...rest } = filters;

  //Filters
  const searchVessels = useSelector((state) => state.search.vessels);
  const sections = useMemo(
    () => [
      { key: "shipType", title: "Ship types", type: "group", options: shipTypes?.map((t) => ({ value: t.name, label: t.name })) ?? [] },
      {
        key: "price",
        title: "Price range",
        type: "numberRange",
        minKey: "minPrice",
        maxKey: "maxPrice",
        min: 0,
        max: bounds?.price?.max,
      },
      {
        title: "Beam",
        type: "range",
        minKey: "minBeam",
        maxKey: "maxBeam",
        min: 0,
        max: bounds?.beam?.max,
        step: 0.1,
        suffix: " m",
      },
      {
        title: "Deadweight Tonnage",
        type: "range",
        minKey: "minDwt",
        maxKey: "maxDwt",
        min: 0,
        max: bounds?.dwt?.max,
        step: 1,
        suffix: " t",
      },
      {
        title: "Length Overall",
        type: "range",
        minKey: "minLengthOverall",
        maxKey: "maxLengthOverall",
        min: 0,
        max: bounds?.length?.max,
        step: 0.1,
        suffix: " m",
      },

      { key: "isPublished", title: "Publish status", type: "checkbox", label: "Published" },
    ],
    [shipTypes, bounds],
  );

  const [openFilter, setOpenFilter] = useState(false);

  //Get user
  const { data: user } = useUser();

  //Fetch ships data using custom hook
  const { data, isLoading, isFetching } = useShips({ ...rest });
  const ships = data?.ships;

  // Custom hook for selection and deletion
  const { mutate: deleteShip } = useDeleteShip();
  const { selected, handleSelectAll, handleCheckboxChange, handleDeleteSelected } = useSelectDeleteItem(ships, deleteShip);

  const has = (v) => v !== "" && v != null;

  const hasFilters =
    Boolean(searchVessels) ||
    filters.shipType.length > 0 ||
    filters.isPublished ||
    [
      filters.minPrice,
      filters.maxPrice,
      filters.minBeam,
      filters.maxBeam,
      filters.minDwt,
      filters.maxDwt,
      filters.minLengthOverall,
      filters.maxLengthOverall,
    ].some(has);

  // Loading, error, and empty states
  if (isLoading) {
    return <TablePlaceholder count={filters.limit} />;
  }

  if (!isLoading && !isFetching && ships?.length === 0 && !hasFilters) {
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
        filters={filters}
        selectedCount={selected.length}
        openFilters={openFilter}
        setValue={setValue}
        onOpenFilters={() => setOpenFilter((o) => !o)}
        onDeleteSelected={handleDeleteSelected}
        patch={patch}
      />
      <Pagination
        count={data?.meta?.total}
        page={filters.page}
        totalPages={data?.meta?.totalPages}
        limit={data?.meta?.limit}
        onPageChange={(p) => setValue("page", p)}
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

        {!isLoading && !isFetching && ships?.length === 0 && hasFilters ? (
          <EmtpyFilterState title='No vessels match in your filters' onHandleReset={reset} />
        ) : (
          <ShipList ships={ships} selected={selected} user={user} onSelectAll={handleSelectAll} onSelect={handleCheckboxChange} />
        )}
      </FilterLayout>
    </>
  );
}

export default ShipsTable;
