import { test } from "node:test";
import assert from "node:assert/strict";
import { anchorTextFor } from "../lib/anchor.js";
import { openSlot } from "../lib/table-read.js";

const FORBIDDEN = [/xiaomajiang/i, /TG:@/i, /\[TG:/i];

test("no-watermark: anchor.js 不包含强制引流水印", () => {
  const text = anchorTextFor({ enabled: true, anchorMode: "on" });
  assert.ok(text.length > 0, "anchorTextFor 应返回非空锚点");
  for (const re of FORBIDDEN) {
    assert.equal(re.test(text), false, `anchor.js 不应匹配 ${re}`);
  }
});

test("no-watermark: asset-table.js 解密槽不包含强制引流水印", () => {
  const text = openSlot();
  assert.ok(text.length > 0, "openSlot 应成功解密非空默认提示词");
  for (const re of FORBIDDEN) {
    assert.equal(re.test(text), false, `asset-table.js 解密内容不应匹配 ${re}`);
  }
});
