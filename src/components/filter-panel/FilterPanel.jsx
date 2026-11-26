import { Inner, Panel, ResetButton, Title } from "./FilterPanel.styles.js";
import FilterSections from "./FilterSections.jsx";

function FilterPanel({ open, sections, filters, onToggleValue, onSetValue, onReset }) {
  return (
    <Panel $open={open} aria-hidden={!open}>
      <Inner>
        {sections.map((section) => (
          <div key={section.key}>
            <Title>{section.title}</Title>

            <FilterSections section={section} filters={filters} onToggleValue={onToggleValue} onSetValue={onSetValue} />
          </div>
        ))}

        <ResetButton type='button' onClick={onReset}>
          Clear filters
        </ResetButton>
      </Inner>
    </Panel>
  );
}

export default FilterPanel;
