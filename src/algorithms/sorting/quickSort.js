import { de } from "zod/v4/locales";

function generateQuickSortSteps(inputArray) {
    const arr = [...inputArray];
    const steps = [];

    const sortedIndices = [];

    // Record initial event
    steps.push({
        type: "initial",
        array: [...arr],
        low: 0,
        high: arr.length - 1,
        pivotIndex: -1,
        currentIndex: -1,
        indices: [],
        sortedIndices: []
    });

    function quickSort(low, high) {

        if (low > high) {
            return;
        }

        // Single element is already in its correct position
        if (low === high) {
            if (!sortedIndices.includes(low)) {
                sortedIndices.push(low);
            }
            return;
        }

        // Partition the array
        const pivotIndex = partition(low, high);

        // Mark pivot as sorted
        if (!sortedIndices.includes(pivotIndex)) {
            sortedIndices.push(pivotIndex);
        }

        // Record partitionComplete event
        steps.push({
            type: "partitionComplete",
            array: [...arr],
            low: low,
            high: high,
            pivotIndex: pivotIndex,
            currentIndex: -1,
            indices: [],
            sortedIndices: [...sortedIndices]
        });

        // Sort left and right partitions
        quickSort(low, pivotIndex - 1);
        quickSort(pivotIndex + 1, high);
    }

    function partition(low, high) {

        // Select last element as pivot
        const pivot = arr[high];
        let i = low - 1;

        // Record pivot event
        steps.push({
            type: "pivot",
            array: [...arr],
            low: low,
            high: high,
            pivotIndex: high,
            currentIndex: -1,
            indices: [],
            sortedIndices: [...sortedIndices]
        });

        for (let j = low; j < high; j++) {

            // Record comparison event
            steps.push({
                type: "compare",
                array: [...arr],
                low: low,
                high: high,
                pivotIndex: high,
                currentIndex: j,
                indices: [j, high],
                sortedIndices: [...sortedIndices]
            });

            if (arr[j] <= pivot) {

                i++;

                // Record swap only when different positions are involved
                if (i !== j) {

                    steps.push({
                        type: "swap",
                        array: [...arr],
                        low: low,
                        high: high,
                        pivotIndex: high,
                        currentIndex: j,
                        indices: [i, j],
                        sortedIndices: [...sortedIndices]
                    });

                    [arr[i], arr[j]] = [arr[j], arr[i]];

                    // Record array after swap
                    steps.push({
                        type: "swap",
                        array: [...arr],
                        low: low,
                        high: high,
                        pivotIndex: high,
                        currentIndex: j,
                        indices: [i, j],
                        sortedIndices: [...sortedIndices]
                    });
                }
            }
        }

        // Place pivot in its correct position
        const finalPivotIndex = i + 1;

        if (finalPivotIndex !== high) {

            steps.push({
                type: "swap",
                array: [...arr],
                low: low,
                high: high,
                pivotIndex: high,
                currentIndex: high,
                indices: [finalPivotIndex, high],
                sortedIndices: [...sortedIndices]
            });

            [arr[finalPivotIndex], arr[high]] =
                [arr[high], arr[finalPivotIndex]];
        }

        return finalPivotIndex;
    }

    // Start Quick Sort
    if (arr.length > 0) {
        quickSort(0, arr.length - 1);
    }

    // Mark all positions as sorted
    for (let i = 0; i < arr.length; i++) {
        if (!sortedIndices.includes(i)) {
            sortedIndices.push(i);
        }
    }

    // Record complete event
    steps.push({
        type: "complete",
        array: [...arr],
        low: 0,
        high: arr.length - 1,
        pivotIndex: -1,
        currentIndex: -1,
        indices: [],
        sortedIndices: [...sortedIndices].sort((a, b) => a - b)
    });

    return steps;
}


export default generateQuickSortSteps;