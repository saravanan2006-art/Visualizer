
function generateMoveZeroesSteps(inputArray) {

    const array = [...inputArray];
    const steps = [];

    let slow = 0;
    let fast = 0;

    function addStep(type, message, activeLine, indices = []) {
        steps.push({
            type,
            array: [...array],
            slow,
            fast,
            indices: [...indices],
            message,
            activeLine
        });
    }

    // Initial state
    addStep(
        "initial",
        "Initialize slow and fast pointers at index 0.",
        "initialize"
    );

    while (fast < array.length) {

        addStep(
            "compare",
            `Checking element at index ${fast}.`,
            "checkElement",
            [fast]
        );

        if (array[fast] !== 0) {

            addStep(
                "non-zero",
                `Element ${array[fast]} is non-zero.`,
                "checkNonZero",
                [fast]
            );

            // Check whether pointers are different
            addStep(
                "check-pointers",
                `Checking whether slow (${slow}) and fast (${fast}) are different.`,
                "checkPointers",
                [slow, fast]
            );

            if (slow !== fast) {

                addStep(
                    "swap",
                    `Swapping elements at indices ${slow} and ${fast}.`,
                    "swapElements",
                    [slow, fast]
                );

                [array[slow], array[fast]] =
                    [array[fast], array[slow]];

                addStep(
                    "swapped",
                    "Elements swapped successfully.",
                    "swapElements",
                    [slow, fast]
                );

            }

            // Increment slow pointer
            slow++;

            addStep(
                "move-slow",
                `Slow pointer moved to index ${slow}.`,
                "incrementSlow"
            );

        } else {

            addStep(
                "zero",
                `Zero found at index ${fast}. Skipping it.`,
                "checkNonZero",
                [fast]
            );

        }

        // Increment fast pointer
        fast++;

        addStep(
            "move-fast",
            `Fast pointer moved to index ${fast}.`,
            "incrementFast"
        );
    }

    // Completion
    addStep(
        "complete",
        "All zeros have been moved to the end of the array.",
        "complete"
    );

    return steps;
}

export default generateMoveZeroesSteps;
