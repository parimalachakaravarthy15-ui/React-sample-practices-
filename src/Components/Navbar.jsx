import react from "react";
import "./navbar.css"
export default function Navbar()
{
    return(
        <>
            <div className="nav">
                <ul className="list">
                    <li>Service</li>
                    <li>Projects</li>
                    <li>About</li>
                </ul>
                <button className="btn1">Contact</button>
                <h1 className="h1">LOGO</h1>
            </div>
        </>
    )
}