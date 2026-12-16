import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import styled from "styled-components";
import { ChevronLeft, ChevronRight, Globe, Trash2 } from "lucide-react";

import BlogColumn from "./BlogColumn.jsx";
import Checkbox from "../ui/Checkbox.jsx";
import CustomTable from "../ui/CustomTable.jsx";
import Button from "../ui/Button.jsx";
import TablePlaceholder from "../../components/ui/TablePlaceholder.jsx";
import Pagination from "../Pagination.jsx";
import Sort from "../ui/Sort.jsx";
import EmptyState from "../EmptyState.jsx";

import { useSelectDeleteItem } from "../../hooks/useSelectDeleteItem.js";
import { useDeleteBlog, useGetBlogs } from "../../hooks/useBlog.js";

import { PAGE_SIZE } from "../../constants/index.js";
import { FilterLayout } from "../filter-panel/FilterPanel.styles.js";
import { useSideFilters } from "../../hooks/useSideFilters.js";
import { useGetBlogCategories } from "../../hooks/useBlogCategory.js";
import EmtpyFilterState from "../ui/EmtpyFilterState.jsx";
import FilterPanel from "../filter-panel/FilterPanel.jsx";

const DEFAULT_FILTERS = {
  search: "",
  categories: [],
  tags: [],
  dateFrom: undefined,
  dateTo: undefined,
  status: [],
  page: 1,
  limit: PAGE_SIZE,
  sortBy: "createdAt",
  order: "desc",
};

const BlogList = () => {
  const [openFilter, setOpenFilter] = useState(false);

  //Filters
  const searchBlogs = useSelector((state) => state.search.blogs);
  const { filters, toggleValue, setValue, patch, reset } = useSideFilters(DEFAULT_FILTERS);

  /* API */
  const { data, isLoading, isFetching } = useGetBlogs({ ...filters, search: searchBlogs });
  const { data: blogCategories } = useGetBlogCategories();

  const allCategories = blogCategories?.map((cat) => ({ label: cat.title, value: cat.id }));

  const sections = useMemo(() => [
    { key: "categories", title: "Categories", type: "group", options: allCategories },
    {
      key: "status",
      title: "Status",
      type: "group",
      options: [
        { value: "DRAFT", label: "Draft" },
        { value: "PUBLISHED", label: "Published" },
        { value: "ARCHIVED", label: "Archived" },
      ],
    },
    { fromKey: "dateFrom", toKey: "dateTo", title: "Date", type: "dateRange" },
  ]);

  /* Handle delete items */
  const { selected, handleSelectAll, handleCheckboxChange, handleDeleteSelected } = useSelectDeleteItem(
    data?.blogs,
    useDeleteBlog().mutate,
  );

  //Sort
  const BLOG_SORT = [
    { value: "newest", label: "Newest", sortBy: "createdAt", order: "desc" },
    { value: "oldest", label: "Oldest", sortBy: "createdAt", order: "asc" },
    { value: "titleAsc", label: "Title (A-Z)", sortBy: "title", order: "asc" },
    { value: "titleDesc", label: "Title (Z-A)", sortBy: "title", order: "desc" },
    { value: "viewsDesc", label: "Most views", sortBy: "views", order: "desc" },
    { value: "viewsAsc", label: "Lowest views", sortBy: "views", order: "asc" },
  ];

  //handle sort
  const currentSort = BLOG_SORT.find((o) => o.sortBy === filters.sortBy && o.order === filters.order)?.value ?? "";
  const sortOptions = BLOG_SORT.map((item) => ({ value: item.value, name: item.label }));

  const handleSortChange = (value) => {
    const opt = BLOG_SORT.find((o) => o.value === value);
    if (!opt) return;
    patch({ sortBy: opt.sortBy, order: opt.order, page: 1 });
  };

  //Has filters
  const has = (v) => v !== "" && v != null;

  const hasFilters =
    Boolean(searchBlogs) || filters.categories.length > 0 || filters.status.length > 0 || [filters.dateFrom, filters.dateTo].some(has);

  // Table columns configuration
  const tableColumns = [
    {
      header: (
        <Checkbox
          checked={selected?.length > 0 && selected?.length === data?.blogs.length}
          onChange={(checked) => handleSelectAll(checked)}
        />
      ),
      accessor: "delete row",
      style: "hidden-table-sm",
    },
    { header: "Image", accessor: "image", style: "hidden-table-sm" },
    { header: "Blog title", accessor: "blog title" },
    { header: "Category", accessor: "blog category" },
    { header: "Status", accessor: "status" },
    { header: "Views", accessor: "views" },
    { header: "Actions", accessor: "actions" },
  ];

  if (isLoading) {
    return <TablePlaceholder count={filters.limit} />;
  }

  if (!isLoading && data?.blogs?.length === 0 && !hasFilters) {
    return (
      <EmptyState message='No blogs' icon={<Globe />}>
        <p>
          There are no blogs to display right now. <br /> Create a blog to get started.
        </p>
      </EmptyState>
    );
  }

  const renderRow = (item) => <BlogColumn key={item.id} data={item} selectedBlog={selected} onCheckboxChange={handleCheckboxChange} />;

  return (
    <>
      <BlogHeader>
        <ShipFilterWrap onClick={() => setOpenFilter((o) => !o)}>
          <div>Filters</div>
          {openFilter ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
        </ShipFilterWrap>

        <Sort items={sortOptions} value={currentSort} onChange={handleSortChange} />
      </BlogHeader>

      <FilterLayout $open={openFilter}>
        <FilterPanel
          open={openFilter}
          sections={sections}
          filters={filters}
          onToggleValue={toggleValue}
          onSetValue={setValue}
          onReset={reset}
        />

        {!isLoading && !isFetching && data?.blogs?.length === 0 && hasFilters ? (
          <EmtpyFilterState title='No blog match in your filters' onHandleReset={reset} />
        ) : (
          <RightBox>
            <FlexWrapper>
              {selected.length > 0 && (
                <div>
                  <Button $variation='danger' onClick={handleDeleteSelected}>
                    <Trash2 size={14} />
                    <div>
                      Delete {selected.length} item
                      {selected.length > 1 ? "s" : ""}
                    </div>
                  </Button>
                </div>
              )}
            </FlexWrapper>
            <div>
              {isFetching ? (
                <TablePlaceholder count={filters.limit} />
              ) : (
                <CustomTable columns={tableColumns} renderRow={renderRow} data={data?.blogs} />
              )}
            </div>
            <Pagination
              count={data?.meta?.total}
              page={filters.page}
              limit={data?.meta?.limit}
              totalPages={data?.meta?.totalPages}
              onPageChange={(p) => setValue("page", p)}
            />
          </RightBox>
        )}
      </FilterLayout>
    </>
  );
};

export default BlogList;

const BlogHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  min-height: 4.5rem;
  margin-bottom: 1.5rem;
`;

const RightBox = styled.section``;

const FlexWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 3rem;
`;

const ShipFilterWrap = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.7rem;
  height: 4rem;
  padding: 0 1.4rem;
  border: 1px solid var(--color-grey-300);
  border-radius: var(--border-radius-sm);
  background: var(--color-white);
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--color-grey-700);
  cursor: pointer;
  transition:
    background 0.2s,
    border-color 0.2s;
`;

/* const FilterState = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-top: 4rem;
`; */
