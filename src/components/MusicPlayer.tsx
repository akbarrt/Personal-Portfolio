import { useEffect, useRef, useState } from "react";

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onPlay = () => {
      setPlaying(true);
      setFailed(false);
    };
    const onPause = () => setPlaying(false);
    const onError = () => {
      setFailed(true);
      setPlaying(false);
    };

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("error", onError);

    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("error", onError);
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      void audio.play().catch(() => setFailed(true));
    } else {
      audio.pause();
    }
  };

  return (
    <div className="fixed right-4 bottom-4 z-40">
      <audio ref={audioRef} src="/massosa-beats.mp3" preload="metadata" />

      <div className="flex items-center gap-2 border border-line bg-surface py-1 pr-3 pl-1">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause background music" : "Play background music"}
          aria-pressed={playing}
          className="flex size-11 items-center justify-center rounded-sm text-ink transition-colors hover:text-accent"
        >
          {playing ? <PauseIcon /> : <PlayIcon />}
        </button>

        <span aria-live="polite" className="font-mono text-xs text-muted">
          {failed ? "Audio unavailable" : "massosa / beats"}
        </span>
      </div>
    </div>
  );
}

function PlayIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      width="14"
      height="14"
      fill="currentColor"
    >
      <path d="M4 2.5v11l9-5.5-9-5.5Z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      width="14"
      height="14"
      fill="currentColor"
    >
      <path d="M4 3h3v10H4zM9 3h3v10H9z" />
    </svg>
  );
}
