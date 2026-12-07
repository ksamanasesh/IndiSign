function ImageUpload(props) {
    return(
        <div className="image-upload">

            <h2>Uploaded Image</h2>
            <p>Select a Sign Image for Recognition</p>

            <input type="file" accept="image/*" onChange={props.handleImageChange} disabled={props.loading}/>

            {props.preview &&(
                <img src={props.preview} alt="Selected Image" width= "300"/>
            )}

            <div className="predict-button">
                <button onClick={props.predictic_Img} disabled={! props.image || props.loading}>
                    {props.loading ? (
                        <span className="loading-text">
                            Predicting
                            <span>.</span>
                            <span>.</span>
                            <span>.</span>
                        </span>
                    ):(
                        "Predict Sign"
                    )}
                </button>
            </div>
        </div>
    );
}

export default ImageUpload;