
function ArrayDisplay({
    arrayValues,
    getElementClasses,
    startIndex = 0
}) {

    return (
        <div className="array-container">

            {arrayValues.map((value, index) => (

                <div key={index} className="array-cell">

                    <div className={getElementClasses(index)}>
                        {value}
                    </div>

                    <div className="index-label">
                        {startIndex + index}
                    </div>

                </div>

            ))}

        </div>
    );
}

export default ArrayDisplay;
