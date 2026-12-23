import type { MessageAuthentification } from './auth'

import type { Transporter } from 'nodemailer'

export function creerEmailsAuthentification(
  transporteur: Transporter,
  expediteur: string,
) {
  if (!expediteur.trim()) {
    throw new Error("L'adresse d'expédition des e-mails est obligatoire.")
  }

  return {
    async envoyerVerification({ email, url }: MessageAuthentification) {
      await transporteur.sendMail({
        from: expediteur,
        to: email,
        subject: 'Confirmez votre adresse e-mail',
        text: `Bonjour,\n\nPour confirmer votre adresse e-mail, suivez ce lien :\n${url}\n\nSi vous n'êtes pas à l'origine de cette demande, ignorez cet e-mail.\n\nBonheur sur Seine`,
      })
    },
    async envoyerReinitialisation({ email, url }: MessageAuthentification) {
      await transporteur.sendMail({
        from: expediteur,
        to: email,
        subject: 'Réinitialisez votre mot de passe',
        text: `Bonjour,\n\nPour choisir un nouveau mot de passe, suivez ce lien :\n${url}\n\nSi vous n'êtes pas à l'origine de cette demande, ignorez cet e-mail.\n\nBonheur sur Seine`,
      })
    },
  }
}
