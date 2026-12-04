const { expect, test } = require("@playwright/test");

let browserErrors;

test.beforeEach(async ({ page }) => {
  browserErrors = [];
  page.on("pageerror", (error) => browserErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") {
      browserErrors.push(message.text());
    }
  });
  await page.goto("/app.html");
});

test.afterEach(() => {
  expect(browserErrors).toEqual([]);
});

test("shows the screen menu and the donor screen first", async ({ page }) => {
  await expect(page.getByRole("navigation")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Donor requests" }),
  ).toHaveAttribute("aria-current", "page");
  await expect(
    page.getByRole("button", { name: "Create request" }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Admin panel" })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Matched patient requests" }),
  ).toBeVisible();
});

test("switches screens with v-if, without a page reload", async ({ page }) => {
  await page.getByRole("button", { name: "Create request" }).click();
  await expect(
    page.getByRole("heading", { name: "Create a blood request" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Matched patient requests" }),
  ).toBeHidden();

  await page.getByRole("button", { name: "Admin panel" }).click();
  await expect(
    page.getByRole("heading", { name: "Requests panel" }),
  ).toBeVisible();

  await page.getByRole("button", { name: "Donor requests" }).click();
  await expect(
    page.getByRole("heading", { name: "Matched patient requests" }),
  ).toBeVisible();
});

test("renders the donor request list from the demo data", async ({ page }) => {
  const cards = page.locator("article");
  await expect(cards).toHaveCount(3);
  await expect(cards.first()).toContainText("Ana Popescu");
  await expect(cards.first()).toContainText("County Hospital, Oradea");
  await expect(cards.first()).toContainText("0+");
  await expect(cards.first().getByText("Open")).toBeVisible();
});

test("accepting a request marks it as matched", async ({ page }) => {
  const firstCard = page.locator("article").first();
  await firstCard.getByRole("button", { name: "Accept" }).click();
  await expect(firstCard.getByText("Matched")).toBeVisible();
});

test("dismissing every request shows the empty state", async ({ page }) => {
  while ((await page.locator("article").count()) > 0) {
    await page
      .locator("article")
      .first()
      .getByRole("button", { name: "Dismiss" })
      .click();
  }
  await expect(
    page.getByText("No requests left. Check back later"),
  ).toBeVisible();
});

test("the create-request form binds with v-model and computes units", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Create request" }).click();

  await page.getByLabel("Patient name").fill("Ioana Radu");
  await page.getByLabel("Blood group").selectOption("A+");
  await page.getByLabel("Units needed").fill("2");
  await page.getByLabel("Hospital").fill("City Hospital, Oradea");

  const summary = page.locator("p[aria-live='polite']").first();
  await expect(summary).toContainText("Ioana Radu needs 900 ml of A+");
});

test("saving with a missing field shows an error that editing clears", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Create request" }).click();

  await page.getByRole("button", { name: "Save request" }).click();
  const error = page.getByRole("alert");
  await expect(error).toBeVisible();
  await expect(error).toContainText("required");

  await page.getByLabel("Patient name").fill("Ioana Radu");
  await expect(error).toBeHidden();
});

test("saving a request adds it to the top of the list and clears the form", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Create request" }).click();

  await page.getByLabel("Patient name").fill("Ioana Radu");
  await page.getByLabel("Blood group").selectOption("A+");
  await page.getByLabel("Units needed").fill("2");
  await page.getByLabel("Hospital").fill("City Hospital, Oradea");
  await page.getByRole("button", { name: "Save request" }).click();

  const savedList = page.locator("section > div.mt-3 > article");
  await expect(savedList).toHaveCount(2);
  await expect(savedList.first()).toContainText("Ioana Radu");

  await expect(page.getByLabel("Patient name")).toHaveValue("");
  await expect(page.getByLabel("Blood group")).toHaveValue("");
});

test("the admin panel lists requests, filters them, and counts them", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Admin panel" }).click();

  await expect(page.locator("ul > li")).toHaveCount(4);
  await expect(page.getByText("Showing 4 of 4 requests")).toBeVisible();

  await page.getByLabel("Filter by status").selectOption("open");
  await expect(page.locator("ul > li")).toHaveCount(2);
  await expect(page.getByText("Showing 2 of 4 requests")).toBeVisible();

  await page.getByLabel("Filter by status").selectOption("closed");
  await expect(page.locator("ul > li")).toHaveCount(1);
});

test("closing and deleting requests updates the admin panel", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Admin panel" }).click();

  await page.getByLabel("Filter by status").selectOption("open");
  await expect(page.locator("ul > li")).toHaveCount(2);

  await page.getByRole("button", { name: "Close" }).first().click();
  await expect(page.locator("ul > li")).toHaveCount(1);
  await expect(page.getByText("Showing 1 of 4 requests")).toBeVisible();

  await page.getByRole("button", { name: "Delete" }).click();
  await expect(page.locator("ul > li")).toHaveCount(0);
  await expect(page.getByText("Showing 0 of 3 requests")).toBeVisible();
  await expect(page.getByText("No requests match the filter.")).toBeVisible();

  await page.getByLabel("Filter by status").selectOption("all");
  await expect(page.getByText("Showing 3 of 3 requests")).toBeVisible();
});
