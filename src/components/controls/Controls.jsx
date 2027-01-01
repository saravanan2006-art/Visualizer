function Controls({ onNext, onPrevious, onReset ,onPlay, onPause,playbackSpeed, onSpeedChange, isNextDisabled, isPreviousDisabled, isPlayDisabled, isPauseDisabled}) {
    return (
        <section className="controls panel">

            <h2>Animation Controls</h2>

            <div className="control-buttons">
                <button onClick={onPrevious} disabled={isPreviousDisabled}>Previous</button>
                <button onClick={onNext} disabled={isNextDisabled}>Next</button>
                <button onClick={onReset} disabled={isPreviousDisabled}>Reset</button>
                <button onClick={onPlay} disabled={isPlayDisabled}>Play</button>
                <button onClick={onPause} disabled={isPauseDisabled}>Pause</button>
                <select
                        aria-label="Playback speed"
                        value={playbackSpeed}
                        onChange={(e) => onSpeedChange(e.target.value)}
                >
                        <option value="0.5">0.5×</option>
                        <option value="1">1×</option>
                        <option value="2">2×</option>
                        <option value="4">4×</option>
                </select>
            </div>

        </section>
    );
}

export default Controls;