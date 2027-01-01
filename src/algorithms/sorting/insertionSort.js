
function generateInsertionSortSteps(inputArray) {
    const arr = [...inputArray];
    const steps = [];

    // First element is initially considered sorted
    let sortedIndices = arr.length > 0 ? [0] : [];

    // Record initial event
    steps.push({
        type: "initial",
        array: [...arr],
        indices: [],
        sortedIndices: [...sortedIndices],
        pass: 0,
        swapped: false
    });

    // Insertion Sort using adjacent swaps
    for (let i = 1; i < arr.length; i++) {

        let j = i;

        while (j > 0) {

            // Compare adjacent elements
            const shouldSwap = arr[j - 1] > arr[j];

            // Swap if necessary
            if (shouldSwap) {
                [arr[j - 1], arr[j]] = [arr[j], arr[j - 1]];
            }

            // Record comparison event
            // Record comparison event
            steps.push({
                type: "compare",
                array: [...arr],
                indices: [j - 1, j],
                sortedIndices: shouldSwap
                    ? []
                    : Array.from(
                        { length: i + 1 },
                        (_, index) => index
                    ),
                pass: i,
                swapped: shouldSwap
            });

            // Stop if no swap occurred
            if (!shouldSwap) {
                break;
            }

            // Move j to the left
            j--;
        }

        // Update sorted prefix
        sortedIndices = Array.from(
            { length: i + 1 },
            (_, index) => index
        );

        // Record passComplete event
        steps.push({
            type: "passComplete",
            array: [...arr],
            indices: [],
            sortedIndices: [...sortedIndices],
            pass: i,
            swapped: false
        });
    }

    // Mark all elements as sorted
    sortedIndices = Array.from(
        { length: arr.length },
        (_, index) => index
    );

    // Record complete event
    steps.push({
        type: "complete",
        array: [...arr],
        indices: [],
        sortedIndices: [...sortedIndices],
        pass: Math.max(0, arr.length - 1),
        swapped: false
    });

    return steps;
}

    
export default generateInsertionSortSteps;