// @vitest-environment jsdom
/// <reference types="node" />
import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it } from "vite-plus/test";

const gridClasses = [
  "home-movie-grid",
  "favorites-grid",
  "watch-later-grid",
  "account-movie-grid",
];

const style = document.createElement("style");
style.textContent = readFileSync("src/App.css", "utf8");
document.head.append(style);

afterEach(() => {
  document.body.replaceChildren();
});

describe("shared movie grid styles", () => {
  it.each(gridClasses)("applies the same grid layout to %s", (className) => {
    const grid = document.createElement("div");
    grid.className = className;
    document.body.append(grid);

    const computed = getComputedStyle(grid);
    expect(computed.display).toBe("grid");
    expect(computed.gridTemplateColumns).toBe(
      "repeat(auto-fill, minmax(min(100%, 192px), 1fr))",
    );
    expect(computed.gap).toBe("20px");
  });
});
