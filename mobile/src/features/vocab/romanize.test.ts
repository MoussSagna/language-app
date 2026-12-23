import { describe, expect, it } from "vitest";
import { romanize } from "./romanize";

describe("romanize", () => {
  it.each([
    ["운동", "undong"],
    ["기분", "gibun"],
    ["지나다", "jinada"],
    ["오늘", "oneul"],
    ["하다", "hada"],
    ["안녕하세요", "annyeonghaseyo"],
    ["학생", "haksaeng"],
    ["한국어", "hangugeo"],
    ["감사합니다", "gamsahamnida"],
    ["서울", "seoul"],
    ["신라", "silla"],
  ])("%s → %s", (korean, expected) => {
    expect(romanize(korean)).toBe(expected);
  });

  it("garde les espaces et la ponctuation", () => {
    expect(romanize("안녕히 가세요.")).toBe("annyeonghi gaseyo.");
  });
});
