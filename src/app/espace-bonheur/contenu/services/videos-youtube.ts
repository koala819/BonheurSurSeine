const formatDate = new Intl.DateTimeFormat('fr-FR', {
  timeZone: 'Europe/Paris',
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
})

const formatHeure = new Intl.DateTimeFormat('fr-FR', {
  timeZone: 'Europe/Paris',
  hour: '2-digit',
  minute: '2-digit',
})

// Résumé du cache YouTube affiché dans l'administration ; null s'il est illisible.
export async function obtenirEtatVideosYoutube() {
  try {
    // Import différé : une base YouTube absente ne doit pas bloquer la page.
    const { readCachedChannelVideos } = await import(
      '@/src/lib/youtube-video-cache'
    )
    const cache = await readCachedChannelVideos()
    if (!cache) return { miseAJour: null, nombre: 0 }
    // SQLite enregistre CURRENT_TIMESTAMP en UTC, sans indication de fuseau.
    const date = new Date(`${cache.refreshedAt.replace(' ', 'T')}Z`)
    return {
      miseAJour: `${formatDate.format(date)} à ${formatHeure.format(date)}`,
      nombre: cache.videos.length,
    }
  } catch (erreur) {
    // eslint-disable-next-line no-console
    console.error('Lecture du cache YouTube impossible', erreur)
    return null
  }
}
