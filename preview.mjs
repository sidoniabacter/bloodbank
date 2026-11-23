// Renders the Excalidraw mockup regions to SVG and PNG previews.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { chromium } from "playwright";

// Load the mockup data and prepare the folder for generated previews.
const doc = JSON.parse(
  readFileSync("docs/mockups/blood_bank.excalidraw", "utf8"),
);
mkdirSync("preview", { recursive: true });

// Each entry gives the source bounds and output size for one preview.
const regions = {
  "donor-desktop": [0, 0, 1440, 900],
  "donor-phone": [40, 1130, 440, 880],
  "admin-desktop": [-2775, -57, 1480, 980],
  "admin-phone": [-2285, 1035, 420, 880],
};

// Escape text before inserting it into SVG markup.
function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Convert the visible mockup elements inside one region into SVG markup.
function svgFor([x0, y0, w, h]) {
  const parts = [];
  for (const e of doc.elements) {
    if (e.isDeleted) continue;
    if (
      e.x + e.width < x0 ||
      e.x > x0 + w ||
      e.y + e.height < y0 ||
      e.y > y0 + h
    )
      continue;
    const x = e.x - x0,
      y = e.y - y0;
    if (e.type === "rectangle") {
      parts.push(
        `<rect x="${x}" y="${y}" width="${e.width}" height="${e.height}" rx="8" fill="${e.backgroundColor}" stroke="${e.strokeColor}" stroke-width="${e.strokeWidth}"/>`,
      );
    } else if (e.type === "ellipse") {
      parts.push(
        `<ellipse cx="${x + e.width / 2}" cy="${y + e.height / 2}" rx="${e.width / 2}" ry="${e.height / 2}" fill="${e.backgroundColor}" stroke="${e.strokeColor}" stroke-width="${e.strokeWidth}"/>`,
      );
    } else if (e.type === "text") {
      const anchor = e.textAlign === "center" ? "middle" : "start";
      const tx = e.textAlign === "center" ? x + e.width / 2 : x;
      const fam =
        e.fontFamily === 1
          ? "Georgia, 'Times New Roman', serif"
          : "Helvetica, Arial, sans-serif";
      const lines = e.text.split("\n");
      const spans = lines
        .map(
          (ln, i) =>
            `<tspan x="${tx}" dy="${i === 0 ? e.fontSize : e.fontSize * e.lineHeight}">${esc(ln)}</tspan>`,
        )
        .join("");
      parts.push(
        `<text x="${tx}" y="${y + e.fontSize * 0.85}" font-family="${fam}" font-size="${e.fontSize}" fill="${e.strokeColor}" text-anchor="${anchor}">${spans}</text>`,
      );
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#ffffff"/>${parts.join("")}</svg>`;
}

// Render each region in Chromium and save both SVG and PNG previews.
const browser = await chromium.launch();
const page = await browser.newPage();
for (const [name, region] of Object.entries(regions)) {
  const svg = svgFor(region);
  writeFileSync(`preview/${name}.svg`, svg);
  await page.setViewportSize({ width: region[2], height: region[3] });
  await page.goto(
    "file:///" + process.cwd().replace(/\\/g, "/") + `/preview/${name}.svg`,
  );
  await page.screenshot({ path: `preview/${name}.png` });
  console.log("rendered", name);
}
await browser.close();
