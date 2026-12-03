import { expect, test } from "bun:test";
import { ClearKeyListener } from "../../src/clear-key-listener.ts";
import { OmpKeyboard } from "../../src/omp-keyboard.ts";
import { ScreenClearerSpy } from "../helpers/screen-clearer-spy.ts";

const CLEAR_KEY = "ctrl+l";

test("init does not message the clearer", () => {
  const { clearer } = makeSUT();

  expect(clearer.messages).toEqual([]);
});

test("handleKey clears the screen on the key it is given, named as omp names it", () => {
  const { sut, clearer } = makeSUT();

  sut.handleKey(CLEAR_KEY);

  expect(clearer.messages).toEqual(["clear"]);
});

test("handleKey keeps the key that clears from omp", () => {
  const { sut } = makeSUT();

  expect(sut.handleKey(CLEAR_KEY)).toBe(true);
});

test("handleKey ignores any other key", () => {
  const { sut, clearer } = makeSUT();

  const handled = sut.handleKey("ctrl+k");

  expect(clearer.messages).toEqual([]);
  expect(handled).toBe(false);
});

function makeSUT() {
  const clearer = new ScreenClearerSpy();
  const sut = new ClearKeyListener(new OmpKeyboard(CLEAR_KEY), clearer);
  return { sut, clearer };
}
