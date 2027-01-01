import ArrayDisplay from "./ArrayDisplay";

function MergeSortVisualizer({ currentEvent, currentStep, totalStep }) {

    const fullArray = currentEvent?.array ?? [];

    if (!currentEvent || fullArray.length === 0) {
        return (
            <section className="panel visualization-panel">
                <h2>Merge Sort Visualization</h2>
                <div className="empty-state">
                    <h3>No array to visualize</h3>
                    <p>Enter numbers and click Create Array to get started.</p>
                </div>
            </section>
        );
    }

    // Show the full array for initial and complete events.
    const showFullArray =
        currentEvent.type === "initial" ||
        currentEvent.type === "complete";

    // Determine the displayed subarray boundaries.
    const startIndex = showFullArray ? 0 : currentEvent.left;
    const endIndex = showFullArray
        ? fullArray.length - 1
        : currentEvent.right;

    // Display only the current subarray.
    const arrayValues = fullArray.slice(startIndex, endIndex + 1);

    function getElementClasses(localIndex) {

        const index = startIndex + localIndex;

        const classes = ["array-element"];

        if (currentEvent.type === "divide") {

            if (index >= currentEvent.left && index <= currentEvent.mid) {
                classes.push("merge-left");
            }

            if (index > currentEvent.mid && index <= currentEvent.right) {
                classes.push("merge-right");
            }
        }

        else if (currentEvent.type === "compare") {

            if (currentEvent.indices?.includes(index)) {
                classes.push("active");
            }
        }

        else if (currentEvent.type === "merge") {

            if (index >= currentEvent.left && index <= currentEvent.right) {
                classes.push("merge-range");
            }
        }

        else if (currentEvent.type === "complete") {
            classes.push("completed");
        }

        return classes.join(" ");
    }

    return (
        <section className="panel visualization-panel">

            <h2>Merge Sort Visualization</h2>

            <p>
                Divide the array into smaller subarrays and merge
                them in sorted order.
            </p>

            <div className="execution-info">

                <p>Step: {currentStep + 1} of {totalStep}</p>

                <p>Event Type: {currentEvent.type}</p>

                {!showFullArray && (
                    <>
                        <p>Current Subarray: {startIndex} - {endIndex}</p>

                        {currentEvent.type === "divide" && (
                            <>
                                <p>
                                    Left Subarray: {currentEvent.left} - {currentEvent.mid}
                                </p>
                                <p>
                                    Right Subarray: {currentEvent.mid + 1} - {currentEvent.right}
                                </p>
                            </>
                        )}

                        {currentEvent.type === "compare" && (
                            <p>
                                Comparing Indices: {currentEvent.indices.join(", ")}
                            </p>
                        )}

                        {currentEvent.type === "merge" && (
                            <p>
                                Merged Range: {currentEvent.left} - {currentEvent.right}
                            </p>
                        )}
                    </>
                )}

            </div>

            <h3>Current Subarray</h3>

            <ArrayDisplay
                arrayValues={arrayValues}
                getElementClasses={getElementClasses}
                startIndex={startIndex}
            />

            {currentEvent.type === "complete" && (
                <p>Merge Sort Successfully Completed!</p>
            )}

        </section>
    );
}

export default MergeSortVisualizer;