import React from "react";
import { useEffect, useState } from "react";
import { Range, getTrackBackground } from "react-range";
import styled from "styled-components";
import { formatPriceInput } from "../../utils/formattedPrice.js";

function RangeSlider({ min, max, step = 1, from, to, onCommit, locale = "en-EN", suffix = "" }) {
  const [values, setValues] = useState([from, to]);

  useEffect(() => {
    setValues([from, to]);
  }, [from, to]);

  if (min == null || max == null || min >= max) return null;

  const fmt = (v) => `${formatPriceInput(v, locale)}${suffix}`;

  return (
    <Wrap>
      <Range
        values={values}
        step={step}
        min={min}
        max={max}
        onChange={setValues}
        onFinalChange={([a, b]) => onCommit(a, b)}
        renderTrack={({ props, children }) => (
          <TrackWrap onMouseDown={props.onMouseDown} onTouchStart={props.onTouchStart} style={props.style}>
            <Track
              ref={props.ref}
              style={{
                background: getTrackBackground({
                  values,
                  colors: ["var(--color-grey-200)", "var(--color-accent-600)", "var(--color-grey-200)"],
                  min,
                  max,
                }),
              }}
            >
              {children}
            </Track>
          </TrackWrap>
        )}
        renderThumb={({ props, isDragged }) => {
          const { key, ...rest } = props; // key se ne smije spreadati
          return <Thumb key={key} {...rest} $dragged={isDragged} />;
        }}
      />
      <Values>
        <span>{fmt(values[0])}</span>
        <span>{fmt(values[1])}</span>
      </Values>
    </Wrap>
  );
}

export default RangeSlider;

const Wrap = styled.div`
  padding: 0 0.8rem;
`;

const TrackWrap = styled.div`
  display: flex;
  width: 100%;
  height: 2.4rem;
`;

const Track = styled.div`
  align-self: center;
  width: 100%;
  height: 0.4rem;
  border-radius: 0.4rem;
`;

const Thumb = styled.div`
  height: 1.8rem;
  width: 1.8rem;
  border-radius: 50%;
  background: var(--color-white);
  border: 2px solid var(--color-accent-600);
  box-shadow: ${({ $dragged }) => ($dragged ? "var(--shadow-md)" : "var(--shadow-sm)")};
  outline: none;
  &:focus-visible {
    box-shadow: 0 0 0 3px var(--color-grey-200);
  }
`;

const Values = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 0.6rem;
  font-size: 1.3rem;
`;
