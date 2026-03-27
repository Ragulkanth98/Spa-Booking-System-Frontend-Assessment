import React, { memo } from "react";

export const CELL_WIDTH = 180;
export const CELL_HEIGHT = 60;

const VirtualizedGrid = ({
  therapists = [],
  rowCount = 0,
  bookingMap = new Map(),
  CellComponent,
}) => {
  if (!CellComponent || therapists.length === 0 || rowCount === 0) {
    return <div style={{ padding: 16 }}>No calendar data available.</div>;
  }

  return (
    <div>
      {Array.from({ length: rowCount }).map((_, rowIndex) => (
        <div
          key={rowIndex}
          style={{
            display: "flex",
            height: CELL_HEIGHT,
          }}
        >
          {therapists.map((therapist) => {
            const booking =
              bookingMap.get(`${therapist.id}-${rowIndex}`) || null;

            return (
              <div
                key={`${therapist.id}-${rowIndex}`}
                style={{
                  width: CELL_WIDTH,
                  minWidth: CELL_WIDTH,
                  height: CELL_HEIGHT,
                }}
              >
                <CellComponent
                  therapist={therapist}
                  rowIndex={rowIndex}
                  booking={booking}
                />
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default memo(VirtualizedGrid);