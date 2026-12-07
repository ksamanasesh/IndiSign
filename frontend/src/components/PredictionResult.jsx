function PredictionResult({prediction, confidence, error, loading}) {
    return(
        <div className="prediction-result">

            {loading ? (

                <div className="loaded-container">
                    <div className="loader"></div>
                    <h3>Predicting Sign. . . .</h3>
                    <p>Analyzing the uploaded image</p>
                </div>
                
            ) : prediction ? (
                    <div className="result-content">
                        
                        <p>Recognized Sign</p>
                        <h1 className="predicted-sign">{prediction}</h1>

                        <div className="confidence-info">
                            <p>Confidence Level</p>
                            <span>{confidence}%</span>
                        </div>

                        <div className="confidence-bar">
                            <div className="confidence-fill" style={{width: `${confidence}%`}} />
                        </div>
                    </div>
            ):(
                !error && (
                    <p className="empty-result">
                        Upload an image to recognize a sign
                    </p>
                )
            )}

            {error && (
                <p className="error-message" style={{color : "red"}}>{error}</p>
            )}
        </div>
    );
}

export default PredictionResult