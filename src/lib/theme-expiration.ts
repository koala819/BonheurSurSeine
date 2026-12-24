export const CLE_DATE_CHOIX_THEME = 'theme-date-choix'
export const DUREE_CHOIX_THEME_MS = 48 * 60 * 60 * 1000

export const scriptExpirationTheme = `
  (() => {
    try {
      const stockage = window.localStorage
      const theme = stockage.getItem('theme')
      const dateChoix = Number(stockage.getItem(${JSON.stringify(CLE_DATE_CHOIX_THEME)}))

      if (
        (theme === 'light' || theme === 'dark') &&
        (!Number.isFinite(dateChoix) || dateChoix <= 0 ||
          Date.now() - dateChoix >= ${DUREE_CHOIX_THEME_MS})
      ) {
        stockage.removeItem(${JSON.stringify(CLE_DATE_CHOIX_THEME)})
        stockage.removeItem('theme')
      }
    } catch (erreur) {
      console.warn("Impossible de vérifier l'expiration du thème.", erreur)
    }
  })();
`
