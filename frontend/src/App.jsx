import { useState } from 'react'
import Navbar from './components/Navbar';
import ImageUpload from './components/ImageUpload';
import PredictionResult from './components/PredictionResult';
import About from './components/about';
import Footer from './components/footer';
import './App.css'

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const[image, setImage] = useState(null);
  const[preview, setPreview] = useState(null);

  const[prediction, setPrediction] = useState(null);
  const[confidence, setConfidence] = useState(null);
  const[loading, setLoading] = useState(false);
  const[error, setError] = useState(null);
  
  const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (file){

      if (preview){
        URL.revokeObjectURL(preview);
      }

      setImage(file);
      setPreview(URL.createObjectURL(file));
      setPrediction(null);
      setConfidence(null);
      setError(null);
    }
  }

  const predictic_Img = async () => {
    if (!image){
      setError("Please select an image");
      return;
    }

    const formData = new FormData();
    formData.append("image", image);

    setLoading(true);
    setError(null);
    setPrediction(null);
    setConfidence(null);

    try {
      const response = await fetch(
        `${API_URL}/api/predict/`,
        {
          method : "POST",
          body : formData
        }
      );

      const data = await response.json();
      console.log(data);

      if (!response.ok){
        throw new Error(data.error || "Predict Failed");
      }

      setPrediction(data["Prediction Sign"]);
      setConfidence(data["Confidence Level"]);
    
    } catch (err){
      setError(err.message);
    
    } finally {
      setLoading(false);
    }  

  }

  return (
    <div>
      
      <Navbar />
      
      <section id="home" className='hero'>

        <h2>Indian Sign Language Recognition</h2>
        <p>Recognize hand gestures using Deep Learning</p>

      </section>
      
      <section id='recognition' className='recognition'>

        <ImageUpload
        image={image}
        preview={preview}
        loading={loading}
        handleImageChange={handleImageChange}
        predictic_Img={predictic_Img}
      />

      <PredictionResult 
        prediction={prediction}
        confidence={confidence}
        error={error}
        loading={loading}
      />

      </section>

      <About />
      <Footer />

    </div>

        
  )
}

export default App
