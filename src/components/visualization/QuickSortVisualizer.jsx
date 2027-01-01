import ArrayDisplay from "./ArrayDisplay";

function QuickSortVisualizer({ currentEvent, currentStep, totalStep }) {

    const fullArray = currentEvent?.array ?? [];

    if (!currentEvent || fullArray.length === 0) {
        return (
            <section className="panel visualization-panel">
                <h2>Quick Sort Visualization</h2>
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

    // Determine the current partition boundaries.
    const startIndex = showFullArray || currentEvent.low === undefined
        ? 0
        : currentEvent.low;

    const endIndex = showFullArray || currentEvent.high === undefined
        ? fullArray.length - 1
        : currentEvent.high;

    // Display only the current partition.
    const arrayValues = fullArray.slice(startIndex, endIndex + 1);

    function getElementClasses(localIndex) {

        // Convert local index into original array index.
        const index = startIndex + localIndex;

        const classes = ["array-element"];

        if (currentEvent.type === "pivot" &&
            index === currentEvent.pivotIndex) {

            classes.push("quick-pivot");
        }

        else if (currentEvent.type === "compare" &&
            currentEvent.indices?.includes(index)) {

            classes.push(
                index === currentEvent.pivotIndex
                    ? "quick-pivot"
                    : "active"
            );
        }

        else if (currentEvent.type === "swap" &&
            currentEvent.indices?.includes(index)) {

            classes.push("quick-swap");
        }

        else if (currentEvent.type === "partitionComplete" &&
            index === currentEvent.pivotIndex) {

            classes.push("quick-sorted");
        }

        if (currentEvent.sortedIndices?.includes(index) ||
            currentEvent.type === "complete") {

            classes.push("completed");
        }

        return classes.join(" ");
    }

    return (
        <section className="panel visualization-panel">

            <h2>Quick Sort Visualization</h2>

            <p>
                Select a pivot, partition the array, and recursively
                sort the remaining elements.
            </p>

            <div className="execution-info">

                <p>Step: {currentStep + 1} of {totalStep}</p>

                <p>Event Type: {currentEvent.type}</p>

                {!showFullArray && (
                    <>
                        <p>Current Partition: {startIndex} - {endIndex}</p>

                        <p>Low: {startIndex}</p>

                        <p>High: {endIndex}</p>

                        {currentEvent.pivotIndex !== undefined &&
                            currentEvent.pivotIndex >= 0 && (
                                <p>Pivot Index: {currentEvent.pivotIndex}</p>
                            )}

                        {currentEvent.currentIndex !== undefined &&
                            currentEvent.currentIndex >= 0 && (
                                <p>Current Index: {currentEvent.currentIndex}</p>
                            )}

                        {currentEvent.indices?.length > 0 && (
                            <p>
                                Indices: {currentEvent.indices.join(", ")}
                            </p>
                        )}
                    </>
                )}

            </div>

            <h3>Current Partition</h3>

            <ArrayDisplay
                arrayValues={arrayValues}
                getElementClasses={getElementClasses}
                startIndex={startIndex}
            />

            {currentEvent.type === "complete" && (
                <p>Quick Sort Successfully Completed!</p>
            )}

        </section>
    );
}

export default QuickSortVisualizer;