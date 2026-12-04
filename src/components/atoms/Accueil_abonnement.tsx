interface YouTubeSubscribeButtonProps {
  channelUrl?: string
  label?: string
}

export default function YouTubeSubscribeButton({
  channelUrl = 'https://www.youtube.com/@BonheurSurSeine?sub_confirmation=1',
  label = "S'abonner",
}: YouTubeSubscribeButtonProps) {
  return (
    <a
      href={channelUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} à la chaîne YouTube`}
      className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-gray-300/70 dark:border-white/15 bg-white hover:bg-gray-50 dark:bg-[#111927] dark:hover:bg-[#182336] text-gray-900 dark:text-white font-bold text-base shadow-sm transition-all duration-150 hover:scale-[1.02] active:scale-[0.99]"
    >
      {/* Icône YouTube rouge */}
      <svg viewBox="0 0 28 20" className="w-7 h-5 shrink-0" aria-hidden="true">
        <rect width="28" height="20" rx="5" fill="#FF0000" />
        <polygon points="11.5,5.5 18.5,10 11.5,14.5" fill="#FFFFFF" />
      </svg>

      <span>{label}</span>
    </a>
  )
}
