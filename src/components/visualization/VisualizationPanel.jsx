import TwoSumVisualizer from "./TwoSumVisualizer";
import MergeSortVisualizer from "./MergeSortVisualizer";
import QuickSortVisualizer from "./QuickSortVisualizer";
import SearchingVisualizer from "./SearchingVisualizer";
import TwoPointersVisualizer from "./TwoPointersVisualizer";

function VisualizationPanel({
    selectedAlgorithm,
    currentEvent,
    currentStep,
    totalStep
}) {

    // Merge Sort
    if (selectedAlgorithm === "mergeSort") {
        return (
            <MergeSortVisualizer
                currentEvent={currentEvent}
                currentStep={currentStep}
                totalStep={totalStep}
            />
        );
    }


    // Quick Sort
    if (selectedAlgorithm === "quickSort") {
        return (
            <QuickSortVisualizer
                currentEvent={currentEvent}
                currentStep={currentStep}
                totalStep={totalStep}
            />
        );
    }


    // Searching Algorithms
    if (
        selectedAlgorithm === "linearSearch" ||
        selectedAlgorithm === "binarySearch"
    ) {
        return (
            <SearchingVisualizer
                selectedAlgorithm={selectedAlgorithm}
                currentEvent={currentEvent}
                currentStep={currentStep}
                totalStep={totalStep}
            />
        );
    }


    // Move Zeroes
    if (selectedAlgorithm === "moveZeroes") {
        return (
            <TwoPointersVisualizer
                currentEvent={currentEvent}
                currentStep={currentStep}
                totalStep={totalStep}
            />
        );
    }

    // Two Sum
    if (selectedAlgorithm === "twoSum") {
        return (
            <TwoSumVisualizer
                currentEvent={currentEvent}
                currentStep={currentStep}
                totalStep={totalStep}
            />
        );
    }


    // Generic Array Visualization
    const arrayValues = currentEvent?.array ?? [];

    const isSorting =
        selectedAlgorithm.endsWith("Sort");

    const isCompleted =
        currentEvent?.type === "complete";


    return (
        <section className="panel visualization-panel">

            <h2>Visualization Panel</h2>

            <p>
                Visualize your data structures and algorithms here.
            </p>


            {!currentEvent || arrayValues.length === 0 ? (

                <div className="empty-state">

                    <h3>No array to visualize</h3>

                    <p>
                        Enter some numbers above and click Create Array
                        to get started.
                    </p>

                </div>

            ) : (

                <>

                    {/* Execution Information */}
                    <div className="execution-info">

                        <p>
                            Step: {currentStep + 1} of {totalStep}
                        </p>


                        {currentEvent.type === "compare" && (
                            <p>
                                {currentEvent.swapped
                                    ? "Swap performed!"
                                    : "No swap needed."}
                            </p>
                        )}


                        <p>
                            Event Type: {currentEvent.type}
                        </p>


                        {currentEvent.pass !== undefined && (
                            <p>
                                Pass: {currentEvent.pass}
                            </p>
                        )}


                        {currentEvent.indices !== undefined && (
                            <p>
                                Compared Indices:{" "}
                                {currentEvent.indices.join(", ")}
                            </p>
                        )}


                        {currentEvent.earlyTermination && (
                            <p>
                                Array already sorted. Early termination!
                            </p>
                        )}

                    </div>


                    {/* Array Visualization */}
                    <div className="array-container">

                        {arrayValues.map((value, index) => {

                            const isActive =
                                currentEvent.indices?.includes(index);

                            const isSorted =
                                currentEvent.sortedIndices?.includes(index);

                            const elementClasses = [
                                "array-element",
                                isActive ? "active" : "",
                                isSorted ? "completed" : ""
                            ]
                                .filter(Boolean)
                                .join(" ");

                            return (
                                <div
                                    key={index}
                                    className="array-cell"
                                >

                                    <div className={elementClasses}>
                                        {value}
                                    </div>

                                    <div className="index-label">
                                        {index}
                                    </div>

                                </div>
                            );
                        })}

                    </div>


                    {/* Completion Message */}
                    {isCompleted && (
                        <p>
                            {isSorting
                                ? "Sorting Successfully Completed!"
                                : "Algorithm Execution Successfully Completed!"}
                        </p>
                    )}

                </>

            )}

        </section>
    );
}

export default VisualizationPanel;
