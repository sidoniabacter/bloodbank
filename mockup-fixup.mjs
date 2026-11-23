// Applies final layout adjustments to the donor/admin Excalidraw mockups.
// Reads and rewrites docs/mockups/blood_bank.excalidraw.
import { readFileSync, writeFileSync } from "node:fs";

const PATH = "docs/mockups/blood_bank.excalidraw";
const doc = JSON.parse(readFileSync(PATH, "utf8"));
const byId = Object.fromEntries(doc.elements.map((e) => [e.id, e]));
const now = Date.now();

// Update an element by ID or text; throw if the requested element is missing.
function set(id, patch) {
  const el =
    byId[id] ||
    doc.elements.find(
      (e) => (e.text === id || e.originalText === id) && !e.isDeleted,
    );
  if (!el) throw new Error("missing " + id);
  for (const [k, v] of Object.entries(patch)) {
    if (k === "t") {
      el.text = v;
      el.originalText = v;
    } else {
      el[k] = v;
    }
  }
  el.version += 1;
  el.updated = now;
  el.versionNonce = Math.floor(Math.random() * 2 ** 31);
}

// Compare coordinates with a small tolerance for decimal values.
function near(a, b) {
  return Math.abs(a - b) < 0.01;
}

// ---- Donor desktop: labels/notes up, roomier field gaps, demo box fits ----
set("mock-001", { y: 276 }); // "I am logging in as"
set("mock-002", { y: 308 }); // role box
set("mock-003", { y: 320 }); // role value
set("mock-004", { y: 682 }); // Sign in as admin
set("mock-005", { y: 758, height: 92 }); // demo rect
set("mock-006", { y: 764 }); // Demo accounts title
set("mock-007", { y: 784 });
set("mock-008", { y: 800 });
set("mock-009", { y: 816 });
set("mock-010", { y: 832 });
set("mock-011", { isDeleted: true }); // prototype note dropped on desktop
set("WELCOME BACK", { y: 110 });
set("Sign in to your account", { y: 149 });
set("Enter your details to continue.", { y: 207 });
set("E-mail address", { y: 380 });
set("you@example.com", { y: 424 });
set("Password", { y: 486 });
set("Enter your password", { y: 530 });
set("Show password", { y: 530 });
set("Login", { y: 611 });
for (const el of doc.elements) {
  if (el.type !== "rectangle" || el.isDeleted) continue;
  if (near(el.x, 796) && near(el.y, 456)) el.y = 412; // email box
  if (near(el.x, 796) && near(el.y, 546)) el.y = 518; // pass box
  if (near(el.x, 796) && near(el.y, 612)) {
    el.y = 598;
    el.height = 52;
  } // button
  if (el.id === "f73936ed6c594045ab73") {
    el.y = 598;
    el.height = 52;
  }
}
const deskToggle = doc.elements.find(
  (e) => e.text === "Show demo account" && e.y < 1000 && !e.isDeleted,
);
deskToggle.y = 720;
const deskFoot = doc.elements.find(
  (e) =>
    (e.originalText || "").includes("Making every donation") &&
    e.y < 1000 &&
    !e.isDeleted,
);
deskFoot.y = 852;

// Limit text matching to the phone area so desktop copies stay untouched.
function setPh(id, patch) {
  const el = doc.elements.find(
    (e) =>
      (e.text === id || e.originalText === id) && !e.isDeleted && e.y > 1000,
  );
  if (!el) throw new Error("missing phone text " + id);
  return set(el.id, patch);
}

// ---- Donor phone: same rhythm, demo list without box, note/title dropped ----
set("mock-013", { y: 1572 });
set("mock-014", { y: 1581 });
set("mock-015", { y: 1834 });
set("mock-016", { isDeleted: true });
set("mock-017", { isDeleted: true });
set("mock-018", { y: 1878 });
set("mock-019", { y: 1891 });
set("mock-020", { y: 1904 });
set("mock-021", { y: 1917 });
set("mock-022", { isDeleted: true });
setPh("E-mail address", { y: 1626 });
setPh("you@example.com", { y: 1660 });
setPh("Password", { y: 1702 });
setPh("Enter your password", { y: 1736 });
setPh("Show password", { x: 317, y: 1736 });
setPh("Login", { y: 1784 });
for (const el of doc.elements) {
  if (el.type !== "rectangle" || el.isDeleted) continue;
  if (near(el.x, 93) && near(el.y, 1568)) el.y = 1572; // role box
  if (near(el.x, 93) && near(el.y, 1634)) el.y = 1650; // email box
  if (near(el.x, 93) && near(el.y, 1700)) el.y = 1726; // pass box
  if (near(el.x, 93) && near(el.y, 1748)) {
    el.y = 1774;
    el.height = 40;
  } // button
}
const phToggle = doc.elements.find(
  (e) => e.text === "Show demo account" && e.y > 1000 && !e.isDeleted,
);
phToggle.y = 1856;

// ---- Admin desktop: footer below the donor-login link ----
set("mock-052", { y: 818 }); // Not staff? Donor login
set("mock-053", { y: 848 }); // footer
// ---- Admin phone: gap between toggle and demo box ----
set("mock-074", { y: 590 });
set("mock-075", { y: 616, height: 78 });
set("mock-076", { y: 624 });
set("mock-077", { y: 642 });
set("mock-078", { y: 655 });
set("mock-079", { y: 670 });
set("mock-080", { y: 712 });
set("mock-081", { y: 788 });

writeFileSync(PATH, JSON.stringify(doc, null, 2) + "\n");
console.log("fixup applied");
