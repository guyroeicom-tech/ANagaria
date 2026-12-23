// Geometry helpers mirrored from backend/app/domain.py (cell_width, door_count). Keep in sync.
export const cellWidth = (wall) => Math.floor(wall.width / wall.cells.length);
export const hasRail = (cell) => cell.kind === "hang" || cell.kind === "combo";

export function doorCount(wall, doors, c) {
  if (doors === "hinged") return wall.cells.length;
  if (doors === "sliding") return Math.max(2, Math.ceil(wall.width / c.sliding_panel_max));
  return 0;
}

// Sample clothes for scale (not part of the order). Half full, so the wood still shows (spec answer 3.4).
// Sizes in mm; all counts are whole and never negative.
// hangSpace: room under the rail top; clearGap: free height above one shelf.
export function clothesLayout(innerWidth, hangSpace, clearGap) {
  const shirtLength = Math.min(700, hangSpace - 160);  // rail drop + hanger above the shirt
  return {
    shirts: shirtLength > 200 ? Math.max(0, Math.floor((innerWidth - 40) / 180)) : 0,
    shirtLength,
    stacks: innerWidth >= 340 ? Math.max(1, Math.floor(innerWidth / 680)) : 0,
    towels: Math.max(0, Math.min(2, Math.floor((clearGap - 30) / 50))),
  };
}
