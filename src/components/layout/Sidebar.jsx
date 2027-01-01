
import { useState } from "react";

function Sidebar({
    selectedAlgorithm,
    onAlgorithmChange,
    isSidebarCollapsed,
    isMobileMenuOpen,
    onClose
}) {

    const [activeCategory, setActiveCategory] = useState("");

    function handleCategoryClick(category) {
        setActiveCategory(prev =>
            prev === category ? "" : category
        );
    }

    function handleAlgorithmSelect(algorithm) {
        onAlgorithmChange(algorithm);

        // Close menu after selecting an algorithm
        onClose();
    }

    return (
        <nav
            className={`sidebar
                ${isSidebarCollapsed ? "sidebar-collapsed" : ""}
                ${isMobileMenuOpen ? "mobile-menu-open" : ""}
            `}
        >
            <button
                className="sidebar-close"
                onClick={onClose}
                aria-label="Close sidebar"
            >
                &times;
            </button>

            {/* Data Structures */}
            <section>
                <h3 className="side-options">
                    DATA STRUCTURES
                </h3>

                <ul>
                   {/* Arrays */}
                    <li>
                        <button
                            className="sidebar-category"
                            onClick={() => handleCategoryClick("arrays")}
                        >
                            Arrays
                        </button>

                        {activeCategory === "arrays" && (
                            <ul className="algorithm-options">

                                <li>
                                    <button
                                        className={
                                            selectedAlgorithm === "moveZeroes"
                                                ? "selected-algorithm"
                                                : ""
                                        }
                                        onClick={() =>
                                            handleAlgorithmSelect("moveZeroes")
                                        }
                                    >
                                        Move Zeroes
                                    </button>
                                </li>

                                <li>
                                    <button
                                        className={
                                            selectedAlgorithm === "twoSum"
                                                ? "selected-algorithm"
                                                : ""
                                        }
                                        onClick={() =>
                                            handleAlgorithmSelect("twoSum")
                                        }
                                    >
                                        Two Sum II
                                    </button>
                                </li>

                            </ul>
                        )}
                    </li>
                    <li>Stack</li>
                    <li>Queue</li>
                    <li>Linked List</li>
                </ul>
            </section>


            {/* Algorithms */}
            <section>
                <h3 className="side-options">
                    ALGORITHMS
                </h3>

                <ul>

                    {/* Searching */}
                    <li>
                        <button
                            className="sidebar-category"
                            onClick={() =>
                                handleCategoryClick("searching")
                            }
                        >
                            Searching
                        </button>

                        {activeCategory === "searching" && (
                            <ul className="algorithm-options">

                                {/* Linear Search */}
                                <li>
                                    <button
                                        className={
                                            selectedAlgorithm === "linearSearch"
                                                ? "selected-algorithm"
                                                : ""
                                        }
                                        onClick={() =>
                                            handleAlgorithmSelect("linearSearch")
                                        }
                                    >
                                        Linear Search
                                    </button>
                                </li>

                                {/* Binary Search */}
                                <li>
                                    <button
                                        className={
                                            selectedAlgorithm === "binarySearch"
                                                ? "selected-algorithm"
                                                : ""
                                        }
                                        onClick={() =>
                                            handleAlgorithmSelect("binarySearch")
                                        }
                                    >
                                        Binary Search
                                    </button>
                                </li>

                            </ul>
                        )}
                    </li>


                    {/* Sorting */}
                    <li>
                        <button
                            className="sidebar-category"
                            onClick={() =>
                                handleCategoryClick("sorting")
                            }
                        >
                            Sorting
                        </button>

                        {activeCategory === "sorting" && (
                            <ul className="algorithm-options">

                                {/* Bubble Sort */}
                                <li>
                                    <button
                                        className={
                                            selectedAlgorithm === "bubbleSort"
                                                ? "selected-algorithm"
                                                : ""
                                        }
                                        onClick={() =>
                                            handleAlgorithmSelect("bubbleSort")
                                        }
                                    >
                                        Bubble Sort
                                    </button>
                                </li>

                                {/* Insertion Sort */}
                                <li>
                                    <button
                                        className={
                                            selectedAlgorithm === "insertionSort"
                                                ? "selected-algorithm"
                                                : ""
                                        }
                                        onClick={() =>
                                            handleAlgorithmSelect("insertionSort")
                                        }
                                    >
                                        Insertion Sort
                                    </button>
                                </li>

                                {/* Selection Sort */}
                                <li>
                                    <button
                                        className={
                                            selectedAlgorithm === "selectionSort"
                                                ? "selected-algorithm"
                                                : ""
                                        }
                                        onClick={() =>
                                            handleAlgorithmSelect("selectionSort")
                                        }
                                    >
                                        Selection Sort
                                    </button>
                                </li>

                                {/* Merge Sort */}
                                <li>
                                    <button
                                        className={
                                            selectedAlgorithm === "mergeSort"
                                                ? "selected-algorithm"
                                                : ""
                                        }
                                        onClick={() =>
                                            handleAlgorithmSelect("mergeSort")
                                        }
                                    >
                                        Merge Sort
                                    </button>
                                </li>

                                {/* Quick Sort */}
                                <li>
                                    <button
                                        className={
                                            selectedAlgorithm === "quickSort"
                                                ? "selected-algorithm"
                                                : ""
                                        }
                                        onClick={() =>
                                            handleAlgorithmSelect("quickSort")
                                        }
                                    >
                                        Quick Sort
                                    </button>
                                </li>

                            </ul>
                        )}
                    </li>

                </ul>
            </section>

        </nav>
    );
}

export default Sidebar;
