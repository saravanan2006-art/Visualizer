function generateLinearSearchSteps(inputArray, target) {

    const arr = [...inputArray];
    const steps = [];

    // 1. Initial event
    steps.push({
        type: "initial",
        array: [...arr],
        target,
        currentIndex: -1,
        indices: [],
        foundIndex: -1
    });

    // 2. Linear Search
    for (let i = 0; i < arr.length; i++) {

        // Compare event
        steps.push({
            type: "compare",
            array: [...arr],
            target,
            currentIndex: i,
            indices: [i],
            foundIndex: -1
        });

        // Target found
        if (arr[i] === target) {

            steps.push({
                type: "found",
                array: [...arr],
                target,
                currentIndex: i,
                indices: [i],
                foundIndex: i
            });

            return steps;
        }
    }

    // 3. Target not found
    steps.push({
        type: "notFound",
        array: [...arr],
        target,
        currentIndex: -1,
        indices: [],
        foundIndex: -1
    });

    return steps;
}

export default generateLinearSearchSteps;