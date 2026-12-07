function About(){
    return(
        <section id="about" className="about">
            
            <h2>About Indian Sign Language</h2>
            <p>
                IndiSign is an AI-powered Indian Sign Language
                recognition application developed using Deep Learning.
                It recognizes 24 alphabet signs using a trained
                Convolutional Neural Network.
            </p>

            <div className="model-stats">

                <div className="stat-card">
                    <h3>98.53%</h3>
                    <p>Test Accuracy</p>
                </div>

                <div className="stat-card">
                    <h3>24</h3>
                    <p>Alphabet Classes</p>
                </div>

                <div className="stat-card">
                    <h3>4,971</h3>
                    <p>Datasets</p>

                </div>
            </div>
        </section>
    );
}

export default About;