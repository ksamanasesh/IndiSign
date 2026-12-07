function Navbar() {
    return(
        <nav className="navbar">
            <div className="logo">
                Smith Industry
            </div>

            <div className="nav-title">
                Indian Sign Language Assistant
            </div>

            <div className="nav-links">
                <a href="#home">Home</a>
                <a href="#Recognition">Recognition</a>
                <a href="#about">About</a>
            </div>
        </nav>
    );
}

export default Navbar;