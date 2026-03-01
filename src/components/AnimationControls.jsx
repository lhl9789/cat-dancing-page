import './AnimationControls.css';

const MOVE_LABELS = {
  bounce: 'Bounce',
  sway: 'Sway',
  wiggle: 'Wiggle',
  spin: 'Spin',
  disco: 'Disco',
};

const SPEED_OPTIONS = [
  { label: '0.5x', value: 0.5 },
  { label: '1x', value: 1 },
  { label: '1.5x', value: 1.5 },
  { label: '2x', value: 2 },
];

export default function AnimationControls({
  isPlaying,
  currentMove,
  speed,
  danceMoves,
  onTogglePlay,
  onNextMove,
  onSelectMove,
  onChangeSpeed,
}) {
  return (
    <div className="controls" role="toolbar" aria-label="Animation controls">
      <button
        className={`btn btn-play ${isPlaying ? 'playing' : 'stopped'}`}
        onClick={onTogglePlay}
        aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
      >
        {isPlaying ? '⏸ Pause' : '▶ Play'}
      </button>

      <button className="btn btn-next" onClick={onNextMove} aria-label="Next dance move">
        ⏭ Next Move
      </button>

      <div className="move-selector">
        <span className="label">Dance:</span>
        <div className="move-buttons" role="radiogroup" aria-label="Select dance move">
          {danceMoves.map((move) => (
            <button
              key={move}
              className={`btn btn-move ${currentMove === move ? 'active' : ''}`}
              onClick={() => onSelectMove(move)}
              role="radio"
              aria-checked={currentMove === move}
            >
              {MOVE_LABELS[move]}
            </button>
          ))}
        </div>
      </div>

      <div className="speed-control">
        <span className="label">Speed:</span>
        <div className="speed-buttons">
          {SPEED_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              className={`btn btn-speed ${speed === opt.value ? 'active' : ''}`}
              onClick={() => onChangeSpeed(opt.value)}
              aria-label={`Speed ${opt.label}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
