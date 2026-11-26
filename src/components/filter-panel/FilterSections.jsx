import { Group, Input, RangeRow } from "./FilterPanel.styles.js";
import DatePicker from "react-datepicker";
import { parseUrlDate, urlFormatDate } from "../../utils/formatDate.js";

import Checkbox from "../ui/Checkbox.jsx";

function FilterSections({ section, filters, onToggleValue, onSetValue }) {
  switch (section.type) {
    case "checkbox":
      return (
        <Checkbox
          id={`${section.key}-single`}
          checked={!!filters[section.key]}
          label={section.label}
          position='left'
          onChange={(value) => onSetValue(section.key, value)}
        />
      );

    case "group":
      return (
        <Group>
          {section.options.map((opt) => (
            <Checkbox
              key={opt.value}
              id={`${section.key}-${opt.value}`}
              checked={filters[section.key]?.includes(opt.value)}
              label={opt.label}
              position='left'
              onChange={() => onToggleValue(section.key, opt.value)}
            />
          ))}
        </Group>
      );

    case "dateRange": {
      const from = parseUrlDate(filters[section.fromKey]);
      const to = parseUrlDate(filters[section.toKey]);
      return (
        <RangeRow>
          <DatePicker
            selected={from}
            onChange={(date) => onSetValue(section.fromKey, urlFormatDate(date))}
            selectsStart
            startDate={from}
            endDate={to}
            maxDate={to ?? undefined}
            placeholderText='From'
            dateFormat='dd.MM.yyyy'
            isClearable
            calendarClassName='custom-calendar'
            customInput={<Input aria-label='From' />}
          />

          <DatePicker
            selected={to}
            onChange={(date) => onSetValue(section.toKey, urlFormatDate(date))}
            selectsEnd
            startDate={from}
            endDate={to}
            minDate={from ?? undefined}
            placeholderText='To'
            dateFormat='dd.MM.yyyy'
            isClearable
            calendarClassName='custom-calendar'
            customInput={<Input aria-label='To' />}
          />
        </RangeRow>
      );
    }

    default:
      return null;
  }
}

export default FilterSections;
