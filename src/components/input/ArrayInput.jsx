
import { useState } from "react";

function ArrayInput({ selectedAlgorithm, onArrayCreate }) {

    const [arrayInput, setArrayInput] = useState("");
    const [targetInput, setTargetInput] = useState("");
    const [error, setError] = useState("");


    // Algorithms that require a target
    const requiresTarget =
        selectedAlgorithm === "linearSearch" ||
        selectedAlgorithm === "binarySearch" ||
        selectedAlgorithm === "twoSum";


    // Searching algorithms
    const isSearching =
        selectedAlgorithm === "linearSearch" ||
        selectedAlgorithm === "binarySearch";


    function handleCreateArray() {

        setError("");

        if (arrayInput.trim() === "") {
            setError("Input cannot be empty");
            return;
        }


        const elements = arrayInput.split(",");

        if (elements.some(item => item.trim() === "")) {
            setError("Empty elements are not allowed");
            return;
        }


        const values = elements.map(item =>
            Number(item.trim())
        );

        if (!values.every(value => Number.isFinite(value))) {
            setError("Please enter valid numbers");
            return;
        }


        let target;

        if (requiresTarget) {

            if (targetInput.trim() === "") {
                setError("Please enter a search target");
                return;
            }

            target = Number(targetInput.trim());

            if (!Number.isFinite(target)) {
                setError("Please enter a valid search target");
                return;
            }
        }


        const errorMessage = onArrayCreate(values, target);

        if (errorMessage) {
            setError(errorMessage);
        }
    }


    function handleClear() {

        setError("");
        setArrayInput("");
        setTargetInput("");

        onArrayCreate([]);
    }


    return (
        <section className="panel array-input">

            <h2>
                {isSearching ? "Search Input" : "Array Input"}
            </h2>


            {error && (
                <p className="error-message" role="alert">
                    {error}
                </p>
            )}


            <p>
                Enter comma-separated numbers to create an array
                for visualization.
            </p>


            <label htmlFor="array-values">
                Enter Array Elements:
            </label>


            <input
                type="text"
                id="array-values"
                value={arrayInput}
                placeholder="5, 3, 8, 1, 2"
                onChange={(e) => setArrayInput(e.target.value)}
            />


            {requiresTarget && (
                <>
                    <label htmlFor="search-target">
                        Enter Target Value:
                    </label>

                    <input
                        type="text"
                        id="search-target"
                        value={targetInput}
                        placeholder="Enter target value"
                        onChange={(e) => setTargetInput(e.target.value)}
                    />
                </>
            )}


            <button
                type="button"
                className="create-button"
                onClick={handleCreateArray}
            >
                {isSearching ? "Start Search" : "Create Array"}
            </button>


            <button
                type="button"
                className="clear-button"
                onClick={handleClear}
            >
                Clear
            </button>

        </section>
    );
}

export default ArrayInput;
