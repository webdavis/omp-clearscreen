import { expect, test } from "bun:test";
import { IdleScreenClearer } from "../../../src/controllers/idle-screen-clearer.ts";
import { ScreenSpy } from "../../helpers/screen-spy.ts";

test("init does not message the screen", () => {
  const { screen } = makeSUT();

  expect(screen.messages).toEqual([]);
});

test("clear clears the screen", () => {
  const { sut, screen } = makeSUT();

  sut.clear();

  expect(screen.messages).toEqual(["clear"]);
});

test("clear warns and leaves the screen alone while a response is running", () => {
  const { sut, screen } = makeSUT();
  screen.responseIsRunning();

  sut.clear();

  expect(screen.messages).toEqual(["warn"]);
});

function makeSUT() {
  const screen = new ScreenSpy();
  const sut = new IdleScreenClearer(screen);
  return { sut, screen };
}
