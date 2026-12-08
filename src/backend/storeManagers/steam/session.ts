import type { AureliaAccount, AureliaHealthStatus } from './aurelia_types'

/**
 * Decides whether a health probe may be treated as a signed-in Steam session.
 *
 * `login --health` answers with an account name after the session broke — for
 * example on macOS when the keychain item that unlocks `session.json` is not
 * accessible (#6230) — while `logged_in` is `false`. Accepting that response as
 * signed in makes Heroic show an empty library with no hint about what to fix,
 * so only an explicit `logged_in: true` with a non-empty account name counts.
 *
 * @param health result of `aurelia login --health --json`, if the probe ran
 * @returns the account to expose, or `undefined` when Steam needs attention
 */
export function accountFromHealth(
  health: AureliaHealthStatus | undefined
): AureliaAccount | undefined {
  if (!health || health.logged_in !== true) {
    return undefined
  }

  const accountName = health.account
  if (typeof accountName !== 'string' || accountName.length === 0) {
    return undefined
  }

  return {
    steam_id: health.steam_id ?? '',
    account_name: accountName
  }
}
