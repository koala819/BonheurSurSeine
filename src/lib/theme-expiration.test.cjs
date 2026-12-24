require('tsx/cjs')

const assert = require('node:assert/strict')
const { test } = require('node:test')
const vm = require('node:vm')
const {
  CLE_DATE_CHOIX_THEME,
  DUREE_CHOIX_THEME_MS,
  scriptExpirationTheme,
} = require('./theme-expiration.ts')

function verifierExpiration(valeurs, maintenant) {
  const stockage = new Map(Object.entries(valeurs))
  const localStorage = {
    getItem: (cle) => stockage.get(cle) ?? null,
    removeItem: (cle) => stockage.delete(cle),
  }
  vm.runInNewContext(scriptExpirationTheme, {
    window: { localStorage },
    Date: { now: () => maintenant },
    console,
  })
  return stockage
}

test('un choix manuel reste actif avant 48 heures et expire au seuil', () => {
  const dateChoix = 1_000_000
  const valeurs = { theme: 'dark', [CLE_DATE_CHOIX_THEME]: String(dateChoix) }
  const avant = verifierExpiration(valeurs, dateChoix + DUREE_CHOIX_THEME_MS - 1)
  assert.equal(avant.get('theme'), 'dark')
  assert.equal(avant.get(CLE_DATE_CHOIX_THEME), String(dateChoix))

  const expire = verifierExpiration(valeurs, dateChoix + DUREE_CHOIX_THEME_MS)
  assert.equal(expire.has('theme'), false)
  assert.equal(expire.has(CLE_DATE_CHOIX_THEME), false)
})

test('un ancien choix sans date ou avec une date invalide expire', () => {
  for (const date of [undefined, 'invalide', '0']) {
    const valeurs = { theme: 'light' }
    if (date !== undefined) valeurs[CLE_DATE_CHOIX_THEME] = date
    assert.equal(verifierExpiration(valeurs, 1_000_000).has('theme'), false)
  }
})

test('le suivi du système reste actif même sans date', () => {
  assert.equal(
    verifierExpiration({ theme: 'system' }, 1_000_000).get('theme'),
    'system',
  )
})
