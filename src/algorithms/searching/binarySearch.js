
function generateBinarySearchSteps(inputArray, target) {

    const arr = [...inputArray];
    const steps = [];

    // Validate ascending order
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < arr[i - 1]) {
            return {
                error: "Binary Search requires an array sorted in ascending order."
            };
        }
    }

    let low = 0;
    let high = arr.length - 1;

    // Initial event
    steps.push({
        type: "initial",
        array: [...arr],
        target,

        low,
        high,
        mid: -1,

        consideredSubarray: arr.slice(low, high + 1),

        calculation: null,

        indices: [],
        foundIndex: -1,

        decision: "Start searching in the entire array."
    });

    // Binary Search
    while (low <= high) {

        const mid = Math.floor((low + high) / 2);

        // Calculate execution details
        const calculation = {
            left: {
                index: low,
                value: arr[low]
            },

            right: {
                index: high,
                value: arr[high]
            },

            mid: {
                formula: `(${low} + ${high}) / 2`,
                result: (low + high) / 2,
                index: mid,
                value: arr[mid]
            },

            comparison: `${arr[mid]} ${arr[mid] === target
                ? "==="
                : arr[mid] < target
                    ? "<"
                    : ">"} ${target}`
        };

        // Compare event
        steps.push({
            type: "compare",
            array: [...arr],
            target,

            low,
            high,
            mid,

            consideredSubarray: arr.slice(low, high + 1),

            calculation,

            indices: [mid],
            foundIndex: -1,

            decision: `Compare middle element ${arr[mid]} with target ${target}.`
        });

        if (arr[mid] === target) {

            // Found event
            steps.push({
                type: "found",
                array: [...arr],
                target,

                low,
                high,
                mid,

                consideredSubarray: arr.slice(low, high + 1),

                calculation,

                indices: [mid],
                foundIndex: mid,

                decision: `Target ${target} found at index ${mid}.`
            });

            return steps;
        }

        else if (arr[mid] < target) {

            low = mid + 1;

        }

        else {

            high = mid - 1;

        }

        // Range update event
        steps.push({
            type: "rangeUpdate",
            array: [...arr],
            target,

            low,
            high,
            mid,

            consideredSubarray: arr.slice(low, high + 1),

            calculation,

            indices: [],
            foundIndex: -1,

            decision: arr[mid] < target
                ? `${arr[mid]} < ${target}: Eliminate the left portion. New low = ${low}.`
                : `${arr[mid]} > ${target}: Eliminate the right portion. New high = ${high}.`
        });
    }

    // Not found event
    steps.push({
        type: "notFound",
        array: [...arr],
        target,

        low,
        high,
        mid: -1,

        consideredSubarray: [],

        calculation: null,

        indices: [],
        foundIndex: -1,

        decision: `Target ${target} not found.`
    });

    return steps;
}

export default generateBinarySearchSteps;
