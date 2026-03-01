import CatSvg from '../assets/images/CatSvg';
import '../styles/animations.css';
import './DancingCat.css';

export default function DancingCat({ isPlaying, currentMove, speed }) {
  const animationClass = `dance-${currentMove}${isPlaying ? '' : ' paused'}`;

  return (
    <div className="dancing-cat-container">
      <div className="stage">
        <div className="spotlight" />
        <div
          className={`cat-wrapper ${animationClass}`}
          style={{ animationDuration: `${1.2 / speed}s` }}
        >
          <CatSvg className="cat-svg" />
        </div>
        {isPlaying && (
          <div className="music-notes">
            {['🎵', '🎶', '🎵', '🎶', '🎵'].map((note, i) => (
              <span
                key={i}
                className="note"
                style={{
                  left: `${15 + i * 17}%`,
                  animationDelay: `${i * 0.4}s`,
                  animationDuration: `${1.5 + i * 0.2}s`,
                }}
              >
                {note}
              </span>
            ))}
          </div>
        )}
        <div className="shadow" />
      </div>
    </div>
  );
}
