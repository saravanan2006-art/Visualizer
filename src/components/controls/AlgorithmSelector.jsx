function AlgorithmSelector({ selectedAlgorithm, onAlgorithmChange }) {

    return (
        <div className="algorithm-selector">

            <label htmlFor="algorithm">
                Select Algorithm:
            </label>

            <select
                id="algorithm"
                value={selectedAlgorithm}
                onChange={(event) =>
                    onAlgorithmChange(event.target.value)
                }
            >
                <option value="bubbleSort">
                    Bubble Sort
                </option>

                <option value="insertionSort">
                    Insertion Sort
                </option>

            </select>

        </div>
    );
}

export default AlgorithmSelector;