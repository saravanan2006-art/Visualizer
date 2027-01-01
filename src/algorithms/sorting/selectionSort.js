
function generateSelectionSortSteps(inputArray) {
    const arr = [...inputArray];
    const steps = [];

    // Record initial event
    steps.push({
        type: "initial",
        array: [...arr],
        indices: [],
        minIndex: arr.length > 0 ? 0 : -1,
        sortedIndices: [],
        pass: 0,
        swapped: false
    });

    // Selection Sort
    for (let i = 0; i < arr.length - 1; i++) {

        // Assume current position contains the minimum
        let minIndex = i;

        // Find the minimum element in the unsorted portion
        for (let j = i + 1; j < arr.length; j++) {

            // Capture previous minimum index
            const previousMinIndex = minIndex;

            // Compare current minimum with next element
            const shouldUpdateMin = arr[j] < arr[minIndex];

            // Update minimum index if a smaller element is found
            if (shouldUpdateMin) {
                minIndex = j;
            }

            // Record comparison event
            steps.push({
                type: "compare",
                array: [...arr],
                indices: [previousMinIndex, j],
                minIndex: minIndex,
                sortedIndices: Array.from(
                    { length: i },
                    (_, index) => index
                ),
                pass: i + 1,
                swapped: false
            });
        }

        // Swap minimum element into its correct position
        const swapped = minIndex !== i;

        if (swapped) {
            [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
        }

        // Record passComplete event
        steps.push({
            type: "passComplete",
            array: [...arr],
            indices: [],
            minIndex: i,
            sortedIndices: Array.from(
                { length: i + 1 },
                (_, index) => index
            ),
            pass: i + 1,
            swapped: swapped
        });
    }

    // Record complete event
    steps.push({
        type: "complete",
        array: [...arr],
        indices: [],
        minIndex: arr.length > 0 ? arr.length - 1 : -1,
        sortedIndices: Array.from(
            { length: arr.length },
            (_, index) => index
        ),
        pass: Math.max(0, arr.length - 1),
        swapped: false
    });

    return steps;
}

export default generateSelectionSortSteps;