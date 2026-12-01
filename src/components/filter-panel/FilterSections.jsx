import { Group, Input, LabelRange, RangeRow } from "./FilterPanel.styles.js";
import DatePicker from "react-datepicker";
import { parseUrlDate, urlFormatDate } from "../../utils/formatDate.js";

import Checkbox from "../ui/Checkbox.jsx";
import RangeSlider from "../ui/RangeSlider.jsx";

import { formatedPrice, formatPriceInput, formatRangeLabel } from "../../utils/formattedPrice.js";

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

    case "numberRange":
      const label = formatRangeLabel(filters[section.minKey], filters[section.maxKey], {
        suffix: section.suffix,
      });
      return (
        <>
          <RangeRow>
            <Input
              type='text'
              inputMode='numeric'
              placeholder={formatedPrice(section.min ?? 0)}
              value={formatPriceInput(filters[section.minKey])}
              onChange={(e) => onSetValue(section.minKey, e.target.value.replace(/\D/g, ""))}
            />
            <Input
              type='text'
              inputMode='numeric'
              placeholder={formatedPrice(section.max ?? 0)}
              value={formatPriceInput(filters[section.maxKey])}
              onChange={(e) => onSetValue(section.maxKey, e.target.value.replace(/\D/g, ""))}
            />
          </RangeRow>
          {label && <LabelRange>{label}</LabelRange>}
        </>
      );

    case "range": {
      const rawMin = filters[section.minKey];
      const rawMax = filters[section.maxKey];

      return (
        <RangeSlider
          min={section.min}
          max={section.max}
          step={section.step}
          suffix={section.suffix}
          from={rawMin === "" || rawMin == null ? section.min : Number(rawMin)}
          to={rawMax === "" || rawMax == null ? section.max : Number(rawMax)}
          onCommit={(a, b) => {
            const { min, max } = section;
            onSetValue(section.minKey, a <= min ? undefined : String(a));
            onSetValue(section.maxKey, b >= max ? undefined : String(b));
          }}
        />
      );
    }

    default:
      return null;
  }
}

export default FilterSections;
