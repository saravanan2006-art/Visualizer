
function TwoSumVisualizer({
    currentEvent,
    currentStep,
    totalStep
}) {

    if (!currentEvent) {
        return (
            <section className="panel visualization-panel">
                <h2>Two Sum Visualization</h2>

                <div className="empty-state">
                    <h3>No array to visualize</h3>
                    <p>Enter an array and target to get started.</p>
                </div>
            </section>
        );
    }

    const {
        type,
        array = [],
        message,
        activeLine
    } = currentEvent;

    // Support common pointer property names
    const left = currentEvent.left ?? currentEvent.leftIndex;
    const right = currentEvent.right ?? currentEvent.rightIndex;

    // Current sum and target
    const currentSum =
        currentEvent.currentSum ?? currentEvent.sum;

    const target = currentEvent.target;

    // Check completion
    const isFound =
        type === "found" ||
        currentEvent.found === true;

    const isComplete = type === "complete";

    return (
        <section className="panel visualization-panel">

            <h2>Two Sum Visualization</h2>

            <p>
                Find two numbers whose sum equals the target.
            </p>

            {/* Execution Information */}
            <div className="execution-info">

                <p>
                    Step: {currentStep + 1} of {totalStep}
                </p>

                <p>
                    Event Type: {type}
                </p>

                {target !== undefined && (
                    <p>
                        Target: {target}
                    </p>
                )}

                {currentSum !== undefined && (
                    <p>
                        Current Sum: {currentSum}
                    </p>
                )}

                {left !== undefined && right !== undefined && (
                    <p>
                        Left: {left} | Right: {right}
                    </p>
                )}

                {message && (
                    <p>{message}</p>
                )}

            </div>


            {/* Array Visualization */}
            <div className="array-container">

                {array.map((value, index) => {

                    const isLeft = index === left;
                    const isRight = index === right;

                    const isActive = isLeft || isRight;

                    const isCompleted =
                        isFound && isActive;

                    const classes = [
                        "array-element",
                        "two-sum-element",
                        isActive ? "active-element" : "",
                        isLeft ? "left-pointer-element" : "",
                        isRight ? "right-pointer-element" : "",
                        isCompleted ? "completed-element" : ""
                    ]
                        .filter(Boolean)
                        .join(" ");

                    return (
                        <div
                            key={index}
                            className="array-cell"
                        >

                            {/* Pointer Labels */}
                            <div className="pointer-track">

                                {isLeft && (
                                    <span className="left-pointer-label">
                                        L
                                    </span>
                                )}

                                {isRight && (
                                    <span className="right-pointer-label">
                                        R
                                    </span>
                                )}

                            </div>


                            {/* Array Element */}
                            <div className={classes}>
                                {value}
                            </div>


                            {/* Index */}
                            <div className="index-label">
                                {index}
                            </div>

                        </div>
                    );
                })}

            </div>


            {/* Completion Message */}
            {isFound && (
                <p className="success-message">
                    Target Found! Two numbers add up to {target}.
                </p>
            )}

            {isComplete && !isFound && (
                <p>
                    No valid pair found.
                </p>
            )}


            {/* Pseudocode Highlight */}
            {activeLine && (
                <div className="execution-info">
                    <p>
                        Active Operation: {activeLine}
                    </p>
                </div>
            )}

        </section>
    );
}

export default TwoSumVisualizer;
