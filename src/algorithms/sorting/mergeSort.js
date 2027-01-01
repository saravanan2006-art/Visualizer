
function generateMergeSortSteps(inputArray) {
    const arr = [...inputArray];
    const steps = [];

    // Record initial event
    steps.push({
        type: "initial",
        array: [...arr],
        indices: [],
        left: 0,
        mid: -1,
        right: arr.length - 1,
        pass: 0
    });

    let pass = 0;

    function mergeSort(left, right) {

        // Base case: Single element or empty subarray
        if (left >= right) {
            return;
        }

        // Find middle index
        const mid = Math.floor((left + right) / 2);

        // Record divide event
        steps.push({
            type: "divide",
            array: [...arr],
            indices: [],
            left: left,
            mid: mid,
            right: right,
            pass: ++pass
        });

        // Divide left and right subarrays
        mergeSort(left, mid);
        mergeSort(mid + 1, right);

        // Merge the divided subarrays
        merge(left, mid, right);
    }

    function merge(left, mid, right) {
        const leftArray = arr.slice(left, mid + 1);
        const rightArray = arr.slice(mid + 1, right + 1);

        let i = 0;
        let j = 0;
        let k = left;

        const mergedArray = [];

        // Compare elements from both subarrays
        while (i < leftArray.length && j < rightArray.length) {

            const leftIndex = left + i;
            const rightIndex = mid + 1 + j;

            steps.push({
                type: "compare",
                array: [...arr],
                indices: [leftIndex, rightIndex],
                left: left,
                mid: mid,
                right: right,
                pass: pass
            });

            if (leftArray[i] <= rightArray[j]) {
                mergedArray.push(leftArray[i]);
                i++;
            } else {
                mergedArray.push(rightArray[j]);
                j++;
            }
        }

        // Append remaining elements from left subarray
        while (i < leftArray.length) {
            mergedArray.push(leftArray[i]);
            i++;
        }

        // Append remaining elements from right subarray
        while (j < rightArray.length) {
            mergedArray.push(rightArray[j]);
            j++;
        }

        // Copy merged elements back into original array
        for (let index = 0; index < mergedArray.length; index++) {
            arr[k + index] = mergedArray[index];
        }

        // Record merge event
        steps.push({
            type: "merge",
            array: [...arr],
            indices: [],
            left: left,
            mid: mid,
            right: right,
            pass: pass
        });
    }

    // Start Merge Sort
    if (arr.length > 1) {
        mergeSort(0, arr.length - 1);
    }

    // Record complete event
    steps.push({
        type: "complete",
        array: [...arr],
        indices: [],
        left: 0,
        mid: -1,
        right: arr.length - 1,
        pass: pass
    });

    return steps;
}

const steps = generateMergeSortSteps([5,3,7,2,1])
console.log(steps);

export default generateMergeSortSteps;