import { useCallback, useState } from "react";

export const useSideFilters = (defaults) => {
  const [filters, setFilters] = useState(defaults);

  const toggleValue = useCallback((name, value) => {
    setFilters((cur) => {
      const list = cur[name] ?? [];
      return {
        ...cur,
        [name]: list.includes(value) ? list.filter((i) => i !== value) : [...list, value],
        page: 1,
      };
    });
  }, []);

  const setValue = useCallback((name, value) => {
    setFilters((cur) => ({
      ...cur,
      [name]: value,
      ...(name !== "page" && { page: 1 }),
    }));
  }, []);

  const patch = useCallback((changes) => {
    setFilters((cur) => ({ ...cur, page: 1, ...changes }));
  }, []);

  const reset = useCallback(() => setFilters(defaults), [defaults]);

  return { filters, toggleValue, setValue, patch, reset };
};
