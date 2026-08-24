import assert from "node:assert/strict";
import test from "node:test";
import { toSlug } from "../src/slug.js";

test("converts text to a stable slug", () => {
  assert.equal(toSlug(" Add Parser Test "), "add-parser-test");
});
