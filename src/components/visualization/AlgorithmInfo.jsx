
const algorithmData = {

    bubbleSort: {
        name: "Bubble Sort",
        description:
            "Bubble Sort repeatedly compares adjacent elements and swaps them if they are in the wrong order. It continues until the array is sorted.",
        working:
            "Compare adjacent elements, swap when necessary, and repeat passes until the largest remaining element reaches its correct position.",
        best: "O(n)",
        average: "O(n²)",
        worst: "O(n²)",
        space: "O(1)",
        gfgLink: "https://www.geeksforgeeks.org/bubble-sort-algorithm/"
    },

    insertionSort: {
        name: "Insertion Sort",
        description:
            "Insertion Sort builds a sorted portion of the array by inserting each element into its correct position.",
        working:
            "Take each element and move it left through adjacent swaps until it reaches its correct position.",
        best: "O(n)",
        average: "O(n²)",
        worst: "O(n²)",
        space: "O(1)",
        gfgLink: "https://www.geeksforgeeks.org/insertion-sort-algorithm/"
    },

    selectionSort: {
        name: "Selection Sort",
        description:
            "Selection Sort repeatedly finds the smallest element from the unsorted portion and places it at the beginning.",
        working:
            "Find the minimum element in the unsorted portion, swap it with the first unsorted element, and repeat.",
        best: "O(n²)",
        average: "O(n²)",
        worst: "O(n²)",
        space: "O(1)",
        gfgLink: "https://www.geeksforgeeks.org/selection-sort/"
    },

    mergeSort: {
        name: "Merge Sort",
        description:
            "Merge Sort uses the divide-and-conquer technique to divide an array into smaller subarrays and merge them in sorted order.",
        working:
            "Divide the array recursively into halves, sort the smaller subarrays, and merge them into a sorted array.",
        best: "O(n log n)",
        average: "O(n log n)",
        worst: "O(n log n)",
        space: "O(n)",
        gfgLink: "https://www.geeksforgeeks.org/merge-sort/"
    },

    quickSort: {
        name: "Quick Sort",
        description:
            "Quick Sort uses divide and conquer by selecting a pivot and partitioning the array around it.",
        working:
            "Choose a pivot, move smaller or equal elements before it, place the pivot in its correct position, and recursively sort both partitions.",
        best: "O(n log n)",
        average: "O(n log n)",
        worst: "O(n²)",
        space: "O(log n)",
        gfgLink: "https://www.geeksforgeeks.org/quick-sort/"
    },
    linearSearch: {
        name: "Linear Search",
        description:
            "Linear Search sequentially checks each element of an array until the target element is found or the entire array has been searched.",
        working:
            "Start from the first element, compare each element with the target value, and continue until the target is found or the array ends.",
        best: "O(1)",
        average: "O(n)",
        worst: "O(n)",
        space: "O(1)",
        gfgLink: "https://www.geeksforgeeks.org/linear-search/"
    },

    binarySearch: {
        name: "Binary Search",
        description:
            "Binary Search efficiently finds a target element in a sorted array by repeatedly dividing the search interval into two halves.",
        working:
            "Find the middle element and compare it with the target. If the target is smaller, search the left half; otherwise, search the right half. Repeat until the target is found or the search interval becomes empty.",
        best: "O(1)",
        average: "O(log n)",
        worst: "O(log n)",
        space: "O(1)",
        gfgLink: "https://www.geeksforgeeks.org/binary-search/"
    }
};


function AlgorithmInfo({ selectedAlgorithm }) {

    const algorithm = algorithmData[selectedAlgorithm];

    if (!algorithm) {
        return (
            <section className="panel algorithm-info">
                <h2>Algorithm Information</h2>
                <p>Select an algorithm to view its information.</p>
            </section>
        );
    }

    return (
        <section className="panel algorithm-info">

            <h2>Algorithm Information</h2>

            <h3>{algorithm.name}</h3>

            <p>{algorithm.description}</p>

            <h3>Working Principle</h3>

            <p>{algorithm.working}</p>

            <h3>Time and Space Complexity</h3>

            <dl>
                <dt>Best Case:</dt>
                <dd>{algorithm.best}</dd>

                <dt>Average Case:</dt>
                <dd>{algorithm.average}</dd>

                <dt>Worst Case:</dt>
                <dd>{algorithm.worst}</dd>

                <dt>Space Complexity:</dt>
                <dd>{algorithm.space}</dd>
            </dl>

            <a
                href={algorithm.gfgLink}
                target="_blank"
                rel="noopener noreferrer"
                className="learn-more-link"
            >
                Learn More on GeeksforGeeks →
            </a>

        </section>
    );
}

export default AlgorithmInfo;
