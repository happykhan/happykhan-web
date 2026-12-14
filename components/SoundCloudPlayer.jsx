import styles from './SoundCloudPlayer.module.css'

export function getSoundCloudTrackId(guid) {
  return guid?.match(/tracks\/(\d+)/)?.[1] ?? null
}

export default function SoundCloudPlayer({ trackId, title, compact = false, dark = false }) {
  const params = new URLSearchParams({
    url: `https://api.soundcloud.com/tracks/${trackId}`,
    color: '#ff5500',
    auto_play: 'false',
    show_user: 'true',
    ...(compact
      ? { inverse: String(dark) }
      : { hide_related: 'false', show_comments: 'true', show_reposts: 'false', show_teaser: 'true' }),
  })

  return (
    <iframe
      className={compact ? styles.compact : styles.full}
      title={`SoundCloud player for ${title}`}
      width="100%"
      height={compact ? 20 : 166}
      scrolling="no"
      allow="autoplay"
      loading={compact ? 'lazy' : undefined}
      src={`https://w.soundcloud.com/player/?${params}`}
    />
  )
}
