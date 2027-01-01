
import ArrayDisplay from "./ArrayDisplay";

function SearchingVisualizer({
    selectedAlgorithm,
    currentEvent,
    currentStep,
    totalStep
}) {

    const arrayValues = currentEvent?.array ?? [];

    const isBinarySearch = selectedAlgorithm === "binarySearch";

    // Empty state
    if (!currentEvent || arrayValues.length === 0) {

        return (
            <section className="panel visualization-panel">

                <h2>Searching Visualization</h2>

                <div className="empty-state">
                    <h3>No array to visualize</h3>

                    <p>
                        Enter an array and search target
                        to get started.
                    </p>
                </div>

            </section>
        );
    }

    // Determine the visible array
    const visibleArray = isBinarySearch
        ? arrayValues.slice(
            currentEvent.low,
            currentEvent.high + 1
        )
        : arrayValues;

    // Preserve original array indices
    const startIndex = isBinarySearch
        ? currentEvent.low
        : 0;

    // Determine CSS classes for each array element
    function getElementClasses(index) {

        const originalIndex = startIndex + index;

        const classes = ["array-element"];

        if (currentEvent.indices?.includes(originalIndex)) {

            if (currentEvent.type === "found") {
                classes.push("found");
            }
            else if (currentEvent.type === "compare") {
                classes.push("active");
            }
        }

        return classes.join(" ");
    }

    return (

        <section className="panel visualization-panel">

            <h2>
                {isBinarySearch
                    ? "Binary Search Visualization"
                    : "Linear Search Visualization"}
            </h2>

            {/* Execution Information */}
            <div className="execution-info">

                <p>
                    Step: {currentStep + 1} of {totalStep}
                </p>

                <p>
                    Target: {currentEvent.target}
                </p>

                <p>
                    Event Type: {currentEvent.type}
                </p>

                {/* Linear Search Information */}
                
                {/* Binary Search Information */}
                {isBinarySearch && (
                    <>
                        <p>Low: {currentEvent.low}</p>
                        <p>High: {currentEvent.high}</p>
                        <p>Mid: {currentEvent.mid}</p>

                        {currentEvent.calculation && (
                            <div className="binary-calculation">

                                <h3>Mid Calculation</h3>

                                <p>
                                    Left: Index {currentEvent.calculation.left.index}
                                    {" "} | Value: {currentEvent.calculation.left.value}
                                </p>

                                <p>
                                    Right: Index {currentEvent.calculation.right.index}
                                    {" "} | Value: {currentEvent.calculation.right.value}
                                </p>

                                <p>
                                    Mid = {currentEvent.calculation.mid.formula}
                                </p>

                                <p>
                                    Mid = {currentEvent.calculation.mid.result}
                                </p>

                                <p>
                                    Floor = {currentEvent.calculation.mid.index}
                                </p>

                                <p>
                                    Middle Element = {currentEvent.calculation.mid.value}
                                </p>

                                <p>
                                    Comparison: {currentEvent.calculation.comparison}
                                </p>

                            </div>
                        )}
                    </>
                )}


                {/* Binary Search Information */}
                {isBinarySearch && (
                    <>
                        <p>Low: {currentEvent.low}</p>
                        <p>High: {currentEvent.high}</p>
                        <p>Mid: {currentEvent.mid}</p>
                    </>
                )}

            </div>

            {/* Shared Array Display */}
            <ArrayDisplay
                arrayValues={visibleArray}
                getElementClasses={getElementClasses}
                startIndex={startIndex}
            />

            {/* Not Found Message */}
            {currentEvent.type === "notFound" && (
                <p className="error-message">
                    Target {currentEvent.target} not found!
                </p>
            )}

            {/* Found Message */}
            {currentEvent.type === "found" && (
                <p className="success-message">
                    Target {currentEvent.target} found
                    at index {currentEvent.foundIndex}!
                </p>
            )}

        </section>
    );
}

export default SearchingVisualizer;
