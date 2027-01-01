const FAKE_BOT_ID = "123456789";

/**
 * Builds a token that satisfies the BotFather format check. It is joined at
 * runtime so that no token-shaped literal is committed: secret scanners report
 * those as leaked credentials even when they are placeholders.
 */
export function makeFakeBotToken(label = "fake"): string {
  return [FAKE_BOT_ID, `${label}-`.padEnd(35, "x")].join(":");
}
