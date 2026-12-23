---
description: Préserver les données des formulaires de modération React
applyTo: 'src/app/espace-bonheur/**/*.{ts,tsx}'
---

Les formulaires de modération transmettent l'élément dans un champ caché nommé
`identifiant`, jamais `id`. Un contrôle `name="id"` masque la propriété DOM
`form.id` : React peut alors omettre le bouton soumis et perdre son champ
`operation`. Garder les trois onglets et la lecture dans `moderation-actions.ts`
cohérents ; vérifier la soumission par un véritable clic dans le navigateur.
