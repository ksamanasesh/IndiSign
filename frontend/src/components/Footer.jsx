function Footer() {
    return(
        <footer className="footer">
            
            <p>Indi Sign | Indian Sign Language Assistant</p>
            <p>Powered by Smith Industry, React, Django and TensorFlow</p>

            <p>
                &copy; {new Date().getFullYear()} IndiSign
            </p>
        </footer>

    );
}

export default Footer