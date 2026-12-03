import { expect, test } from "bun:test";
import { OmpSettings } from "../../../src/controllers/omp-settings.ts";
import { PluginSettingsStoreSpy } from "../../helpers/plugin-settings-store-spy.ts";

test("clearKey answers ctrl+\\ when no key is set", async () => {
  const { sut } = makeSUT();

  expect(await sut.clearKey("/a/project")).toBe("ctrl+\\");
});

test("clearKey reads this plugin's settings for the project it is given", async () => {
  const { sut, store } = makeSUT();

  await sut.clearKey("/a/project");

  expect(store.messages).toEqual([["@webdavis/omp-clearscreen", "/a/project"]]);
});

test("clearKey answers the key that is set", async () => {
  const { sut, store } = makeSUT();
  store.holds({ key: "alt+k" });

  expect(await sut.clearKey("/a/project")).toBe("alt+k");
});

test("clearKey answers ctrl+\\ when the key that is set is not text", async () => {
  const { sut, store } = makeSUT();
  store.holds({ key: 5 });

  expect(await sut.clearKey("/a/project")).toBe("ctrl+\\");
});

test("clearKey answers ctrl+\\ when omp's settings cannot be read", async () => {
  const { sut, store } = makeSUT();
  store.cannotBeRead();

  expect(await sut.clearKey("/a/project")).toBe("ctrl+\\");
});

function makeSUT() {
  const store = new PluginSettingsStoreSpy();
  const sut = new OmpSettings(store);
  return { sut, store };
}
