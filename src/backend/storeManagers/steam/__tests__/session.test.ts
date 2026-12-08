import { accountFromHealth } from '../session'

describe('accountFromHealth', () => {
  it('accepts a usable session', () => {
    expect(
      accountFromHealth({
        logged_in: true,
        account: 'steamuser',
        steam_id: '76561198000000000'
      })
    ).toEqual({
      steam_id: '76561198000000000',
      account_name: 'steamuser'
    })
  })

  it('falls back to an empty SteamID when Aurelia omits it', () => {
    expect(
      accountFromHealth({ logged_in: true, account: 'steamuser' })
    ).toEqual({
      steam_id: '',
      account_name: 'steamuser'
    })
  })

  it('rejects a stored session Aurelia cannot use', () => {
    // #6230: the macOS keychain item could not be read, so `logged_in` is false
    // while Aurelia still answers with the account name. Treating this as
    // signed in is what left users with an empty library and no error.
    expect(
      accountFromHealth({
        logged_in: false,
        account: 'steamuser',
        steam_id: '76561198000000000'
      })
    ).toBeUndefined()
  })

  it('rejects a probe without a session state', () => {
    expect(accountFromHealth({ account: 'steamuser' })).toBeUndefined()
  })

  it('rejects a usable session that lost the account name', () => {
    expect(accountFromHealth({ logged_in: true })).toBeUndefined()
    expect(
      accountFromHealth({ logged_in: true, account: null })
    ).toBeUndefined()
    expect(accountFromHealth({ logged_in: true, account: '' })).toBeUndefined()
  })

  it('handles a missing probe', () => {
    expect(accountFromHealth(undefined)).toBeUndefined()
  })
})
