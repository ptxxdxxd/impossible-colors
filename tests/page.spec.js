import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";
import path from "node:path";

const PAGE = pathToFileURL(path.resolve("index.html")).href;

test.beforeEach(async ({ page }) => {
  await page.goto(PAGE);
});

test("the All Colors page shows every swatch", async ({ page }) => {
  await page.getByRole("button", { name: "All Colors" }).click();
  await expect(page.locator("#gridComplete .card")).toHaveCount(47);
});

test("the opening page shows a mix of eight", async ({ page }) => {
  await expect(page.locator("#gridGenerator .card")).toHaveCount(8);
});

test("a favourite survives a reload", async ({ page }) => {
  await page.getByRole("button", { name: "All Colors" }).click();
  await page.locator("#gridComplete .card").first().locator(".fav-btn").click();
  await expect(page.locator("#favCount")).toHaveText("(1)");

  await page.reload();
  await expect(page.locator("#favCount")).toHaveText("(1)");
  await page.getByRole("button", { name: /Favorites/ }).click();
  await expect(page.locator("#gridFavorites .card")).toHaveCount(1);
});

test("Escape closes the full-screen view", async ({ page }) => {
  await page.locator("#gridGenerator .card").first().click();
  const overlay = page.locator("#fullscreenOverlay");
  await expect(overlay).toHaveClass(/active/);
  await page.keyboard.press("Escape");
  await expect(overlay).not.toHaveClass(/active/);
});

test("a swatch opens from the keyboard and focus returns after closing", async ({ page }) => {
  const opener = page.locator("#gridGenerator .card-open").first();
  await opener.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#fullscreenOverlay")).toHaveClass(/active/);
  await expect(page.locator("#closeFullscreen")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(opener).toBeFocused();
});

test("the afterimage test removes the disc after the stare time", async ({ page }) => {
  await page.clock.install();
  await page.goto(PAGE);
  await page.getByRole("button", { name: "Afterimage" }).click();
  await page.getByLabel("Colour to see").selectOption("red");
  await page.getByLabel("Effect").selectOption("stygian");
  await page.getByRole("button", { name: "Start" }).click();

  const disc = page.locator("#afterimageDisc");
  await expect(disc).toBeVisible();
  await expect(disc).toHaveCSS("background-color", "rgb(0, 255, 255)");
  await expect(page.locator("#afterimageStage")).toHaveCSS("background-color", "rgb(0, 0, 0)");

  await page.clock.runFor(29_000);
  await expect(disc).toBeVisible();
  await page.clock.runFor(1_000);
  await expect(disc).toBeHidden();
});

test("swatches stop moving when the system asks for reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const swatch = page.locator("#gridGenerator .swatch").first();
  await expect(swatch).toHaveCSS("animation-name", "none");
});
