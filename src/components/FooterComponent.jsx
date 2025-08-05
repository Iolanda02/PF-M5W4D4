import { Link } from "react-router";

function FooterComponent() {
    return (
        <>
        <footer className="d-flex flex-column align-items-center border-top"> 
            <Link to="/" className="link-body-emphasis text-decoration-none" aria-label="EpiBooks"> 
            EpiBooks 📚
            </Link> 
            <p className="text-body-secondary">©2025</p> 
        </footer>
        </>
    )
}

export default FooterComponent;