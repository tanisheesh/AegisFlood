import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { telegramDispatchSchema } from "@/lib/telegram-schema";
import { makeFakeBotToken } from "../fixtures/telegram";

const ROOT = path.resolve(import.meta.dirname, "../..");
const TOKEN_LITERAL = /\b\d{8,10}:[A-Za-z0-9_-]{30,}/;

function listSourceFiles(dir: string): string[] {
  return readdirSync(path.join(ROOT, dir), { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.tsx?$/.test(entry.name))
    .map((entry) => path.join(entry.parentPath, entry.name));
}

describe("committed source", () => {
  it("contains no Telegram-token-shaped literal that secret scanning would flag", () => {
    const offenders = [...listSourceFiles("src"), ...listSourceFiles("tests")].filter((file) =>
      TOKEN_LITERAL.test(readFileSync(file, "utf8")),
    );
    expect(offenders).toEqual([]);
  });

  it("still exercises the real token format through the runtime fixture", () => {
    expect(makeFakeBotToken()).toMatch(TOKEN_LITERAL);
    expect(
      telegramDispatchSchema.safeParse({ botToken: makeFakeBotToken(), chatId: "12345678" })
        .success,
    ).toBe(true);
  });
});
