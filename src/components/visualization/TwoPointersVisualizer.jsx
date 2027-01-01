
import ArrayDisplay from "./ArrayDisplay";

function TwoPointersVisualizer({
    currentEvent,
    currentStep,
    totalStep
}) {

    if (!currentEvent || !currentEvent.array?.length) {
        return (
            <section className="panel visualization-panel">
                <h2>Two Pointers Visualization</h2>

                <div className="empty-state">
                    <h3>No array to visualize</h3>
                    <p>
                        Enter numbers and click Create Array to get started.
                    </p>
                </div>
            </section>
        );
    }

    const {
        type,
        array,
        slow,
        fast,
        indices = [],
        message,
        activeLine
    } = currentEvent;

    // Pseudocode matching the actual algorithm
    const pseudocode = [
        { id: "initialize", text: "slow = 0, fast = 0" },
        { id: "checkElement", text: "while fast < array.length:" },
        { id: "checkNonZero", text: "    if array[fast] != 0:" },
        { id: "checkPointers", text: "        if slow != fast:" },
        { id: "swapElements", text: "            swap(array[slow], array[fast])" },
        { id: "incrementSlow", text: "        slow++" },
        { id: "incrementFast", text: "    fast++" },
        { id: "complete", text: "Algorithm completed" }
    ];


    // Element highlighting
    function getElementClasses(index) {

        const classes = ["move-zeroes-element"];

        const isSlow = index === slow;
        const isFast = index === fast;
        const isActive = indices.includes(index);

        if (isSlow && isFast) {
            classes.push("both-pointer-element");
        } else if (isSlow) {
            classes.push("slow-pointer-element");
        } else if (isFast) {
            classes.push("fast-pointer-element");
        }

        if (isActive) {
            classes.push("active-element");
        }

        if (type === "complete") {
            classes.push("completed-element");
        }

        return classes.join(" ");
    }


    // Pointer labels
    function renderPointer(index) {

        const isSlow = slow === index;
        const isFast = fast === index;

        if (!isSlow && !isFast) return null;

        return (
            <div className="pointer-labels">

                {isSlow && (
                    <span className="slow-pointer-label">S</span>
                )}

                {isFast && (
                    <span className="fast-pointer-label">F</span>
                )}

            </div>
        );
    }


    return (
        <section className="panel two-pointers-visualizer">

            <h2>Two Pointers Visualizer</h2>

            <p className="visualizer-description">
                Move all zeros to the end using slow and fast pointers.
            </p>


            {/* Array Visualization */}
            <div className="two-pointer-array-section">

                <h3>Array Visualization</h3>

                <ArrayDisplay
                    arrayValues={array}
                    getElementClasses={getElementClasses}
                />

                {/* Pointer Track */}
                <div className="array-container pointer-track">

                    {array.map((_, index) => (

                        <div
                            key={index}
                            className="array-cell pointer-position"
                        >
                            {renderPointer(index)}
                        </div>

                    ))}

                    {/* Extra position for pointer after the last element */}
                    <div className="array-cell pointer-position">
                        {renderPointer(array.length)}
                    </div>

                </div>

                <div className="pointer-legend">

                    <span>
                        <span className="slow-pointer-label">S</span>
                        Slow Pointer
                    </span>

                    <span>
                        <span className="fast-pointer-label">F</span>
                        Fast Pointer
                    </span>

                </div>

            </div>


            {/* Current Operation */}
            <div className="two-pointer-message">

                <h3>Current Operation</h3>

                <p>{message}</p>

                {type === "complete" && (
                    <p className="completion-message">
                        All zeros moved successfully!
                    </p>
                )}

            </div>


            {/* Pseudocode */}
            <div className="two-pointer-pseudocode">

                <h3>Pseudocode</h3>

                <pre>
                    {pseudocode.map((line, index) => (

                        <div
                            key={line.id}
                            className={
                                activeLine === line.id
                                    ? "pseudocode-line active-pseudocode-line"
                                    : "pseudocode-line"
                            }
                        >
                            <span className="line-number">
                                {index + 1}.
                            </span>

                            <code>{line.text}</code>

                        </div>

                    ))}
                </pre>

            </div>


            {/* Progress */}
            <div className="two-pointer-progress">

                <span>
                    Step: {currentStep + 1} / {totalStep}
                </span>

                {type === "complete" && (
                    <span className="completion-status">
                        Completed
                    </span>
                )}

            </div>

        </section>
    );
}

export default TwoPointersVisualizer;
