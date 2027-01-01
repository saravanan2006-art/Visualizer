
function generateTwoSumSteps(inputArray, target) {
    const array = [...inputArray];
    const steps = [];

    let left = 0;
    let right = array.length - 1;

    function addStep(type, message, activeLine, indices = []) {
        steps.push({
            type,
            array: [...array],
            left,
            right,
            target,
            sum: null,
            indices: [...indices],
            message,
            activeLine,
            result: null
        });
    }

    addStep(
        "initial",
        `Find two numbers whose sum equals ${target}.`,
        "initialize"
    );

    // Two Sum II requires a sorted array.
    if (!array.every((value, index) =>
        index === 0 || array[index - 1] <= value
    )) {
        addStep(
            "invalid",
            "Two Sum II requires a sorted array.",
            "invalid"
        );
        return steps;
    }

    while (left < right) {
        const sum = array[left] + array[right];

        addStep(
            "compare",
            `Checking ${array[left]} + ${array[right]} = ${sum}.`,
            "calculateSum",
            [left, right]
        );

        // Target found
        if (sum === target) {
            steps.push({
                type: "found",
                array: [...array],
                left,
                right,
                target,
                sum,
                indices: [left, right],
                message: `Pair found! ${array[left]} + ${array[right]} = ${target}.`,
                activeLine: "found",
                result: [left + 1, right + 1]
            });

            return steps;
        }

        // Sum is too small
        if (sum < target) {
            addStep(
                "move-left",
                `${sum} is less than ${target}. Move the left pointer right.`,
                "moveLeft",
                [left, right]
            );

            left++;
        }

        // Sum is too large
        else {
            addStep(
                "move-right",
                `${sum} is greater than ${target}. Move the right pointer left.`,
                "moveRight",
                [left, right]
            );

            right--;
        }
    }

    steps.push({
        type: "not-found",
        array: [...array],
        left,
        right,
        target,
        sum: null,
        indices: [],
        message: "No pair found for the given target.",
        activeLine: "complete",
        result: null
    });

    return steps;
}

export default generateTwoSumSteps;
