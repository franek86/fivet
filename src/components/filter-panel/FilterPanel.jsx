import React from "react";
import Checkbox from "../ui/Checkbox.jsx";

import { Group, Inner, Panel, ResetButton, Title } from "./FilterPanel.styles.js";

function FilterPanel({ open, sections, filters, onToggleValue, onSetValue, onReset }) {
  return (
    <Panel $open={open} aria-hidden={!open}>
      <Inner>
        {sections.map((section) => (
          <div key={section.key}>
            <Title>{section.title}</Title>

            {section.type === "checkbox" ? (
              <Checkbox
                id={`${section.key}-single`}
                checked={!!filters[section.key]}
                label={section.label}
                position='left'
                onChange={(value) => onSetValue(section.key, value)}
              />
            ) : (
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
            )}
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
