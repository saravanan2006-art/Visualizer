function generateBubbleSortSteps(inputArray) {

    // 1. Create a copy to protect the original array
    const arr = [...inputArray];

    // 2. Store all visualization events
    const steps = [];

    steps.push({
        type: "initial",
        array: [...arr],
        sortedIndices: []
    });

    // 3. Optimized Bubble Sort
    for (let i = 0; i < arr.length - 1; i++) {

        let swapped = false;

        for (let j = 0; j < arr.length - i - 1; j++) {

            // Compare adjacent elements
            const shouldSwap = arr[j] > arr[j + 1];

            if (shouldSwap) {

                // Swap elements
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];

                swapped = true;
            }

            // Record comparison event
            steps.push({
                type: "compare",
                indices: [j, j + 1],
                pass: i + 1,
                swapped: shouldSwap,
                array: [...arr],

                // Previously sorted suffix
                sortedIndices: Array.from(
                    { length: i },
                    (_, index) => arr.length - 1 - index
                )
            });
        }

        // Determine whether the entire array is sorted
        const isFullySorted =
            !swapped || i === arr.length - 2;

        // Record completed pass
        steps.push({
            type: "passComplete",
            pass: i + 1,
            array: [...arr],

            sortedIndices: isFullySorted
                ? arr.map((_, index) => index)
                : Array.from(
                    { length: i + 1 },
                    (_, index) => arr.length - 1 - index
                ),

            earlyTermination: !swapped
        });

        // Optimization: stop if no swaps occurred
        if (!swapped) {
            break;
        }
    }

    // 4. Record final completion event
    steps.push({
        type: "complete",
        array: [...arr],
        sortedIndices: arr.map((_, index) => index)
    });

    return steps;
}

export default generateBubbleSortSteps;