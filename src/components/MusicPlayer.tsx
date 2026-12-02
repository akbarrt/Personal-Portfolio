import { useMusic } from "@/hooks/useMusic";

export function MusicPlayer() {
  const { playing, failed, toggle } = useMusic();

  return (
    <div className="fixed right-4 bottom-4 z-40">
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
