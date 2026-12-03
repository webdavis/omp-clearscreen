import type { ScreenClearer } from "./screen-clearer.ts";

export class ClearKeyListener {
  constructor(
    private readonly clearKey: string,
    private readonly clearer: ScreenClearer,
  ) {}

  handleKey(keyId: string): boolean {
    if (keyId !== this.clearKey) return false;
    void this.clearer.clear();
    return true;
  }
}
