import assert from "node:assert/strict";
import { test } from "node:test";
import { youtubeId } from "./website.ts";

test("only real YouTube links give a video id", () => {
  for (const url of ["https://www.youtube.com/watch?v=dQw4w9WgXcQ", "https://www.youtube.com/watch?list=x&v=dQw4w9WgXcQ&t=5", "https://youtu.be/dQw4w9WgXcQ?si=a", "https://youtube.com/shorts/dQw4w9WgXcQ"])
    assert.equal(youtubeId(url), "dQw4w9WgXcQ");
  for (const url of ["https://evil.example/watch?v=dQw4w9WgXcQ", "https://youtu.be/short", "javascript:alert(1)//youtu.be/dQw4w9WgXcQ"]) assert.equal(youtubeId(url), undefined);
});
