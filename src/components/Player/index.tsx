import { useEffect, useRef, useState } from 'react'
import { usePlayer } from '../../contexts/PlayerContext'
import { convertDurationToTimeString } from '../../utils/convertDurationToTimeString'
import styles from './styles.module.scss'

export function Player() {
  const player = usePlayer()
  const episode = player.episodeList[player.currentEpisodeIndex]
  const audio = useRef<HTMLAudioElement>(null)
  const [position, setPosition] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [error, setError] = useState('')
  const duration = seconds || episode?.duration || 0
  const time = (value: number) => convertDurationToTimeString(Math.floor(value))

  useEffect(() => {
    setPosition(0)
    setSeconds(0)
    setError('')
  }, [episode?.url])

  useEffect(() => {
    const element = audio.current
    if (!element) return
    let active = true
    if (player.isPlaying) {
      setError('')
      element.play().catch(() => {
        if (!active) return
        player.setPlayingState(false)
        setError('Não foi possível reproduzir. Confira a conexão ou escolha outro episódio.')
      })
    } else {
      element.pause()
    }
    return () => { active = false }
  }, [episode?.url, player.isPlaying])

  if (!episode) return (
    <aside className={styles.idle}>Escolha um episódio para começar a ouvir.</aside>
  )

  return (
    <aside className={styles.player} aria-label="Reprodutor">
      <div className={styles.summary} aria-live="polite">
        <span>{player.currentEpisodeIndex + 1} de {player.episodeList.length}</span>
        <strong>{episode.title}</strong>
        <span>{episode.members}</span>
      </div>
      <audio ref={audio} key={episode.url} src={episode.url} loop={player.isLooping} preload="metadata"
        onLoadedMetadata={e => {
          if (Number.isFinite(e.currentTarget.duration)) setSeconds(e.currentTarget.duration)
        }}
        onTimeUpdate={e => setPosition(e.currentTarget.currentTime)}
        onEnded={player.hasNext ? player.playNext : player.clearPlayerState}
        onError={() => {
          player.setPlayingState(false)
          setError('Áudio indisponível. Selecione outro episódio.')
        }}
      />
      <div className={styles.controls}>
        {error && <p role="alert">{error}</p>}
        <div className={styles.progress}>
          <span>{time(position)}</span>
          <input type="range" aria-label="Posição no episódio" aria-valuetext={time(position)}
            min={0} max={duration} step={1} value={Math.min(position, duration)} disabled={!duration}
            onChange={e => {
              const value = Number(e.target.value)
              if (audio.current) audio.current.currentTime = value
              setPosition(value)
            }} />
          <span>{time(duration)}</span>
        </div>
        <div className={styles.buttons}>
          <button type="button" aria-pressed={player.isShuffling} onClick={player.toggleShuffle}
            disabled={player.episodeList.length < 2}><img src="/shuffle.svg" alt="Embaralhar" /></button>
          <button type="button" disabled={!player.hasPrevious} onClick={player.playPrevious}>
            <img src="/play-previous.svg" alt="Episódio anterior" />
          </button>
          <button type="button" className={styles.play} onClick={player.togglePlay}>
            <img src={player.isPlaying ? '/pause.svg' : '/play.svg'} alt={player.isPlaying ? 'Pausar' : 'Reproduzir'} />
          </button>
          <button type="button" disabled={!player.hasNext} onClick={player.playNext}>
            <img src="/play-next.svg" alt="Próximo episódio" />
          </button>
          <button type="button" aria-pressed={player.isLooping} onClick={player.toggleLoop}>
            <img src="/repeat.svg" alt="Repetir episódio" />
          </button>
        </div>
      </div>
      <button type="button" className={styles.close} aria-label="Fechar reprodutor" onClick={player.clearPlayerState}>×</button>
    </aside>
  )
}
