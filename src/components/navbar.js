import {Link} from "react-router-dom";
import "./css/navbar.css";

export default function Navbar() {
    return(
      <nav className = "navComponent" style = {{backgroundImage: `url(${process.env.PUBLIC_URL}/galaxyBackground.jpg)`,}}>
        <h1>Web Portfolio</h1>
        <ul>
           <li><Link to = "/">Home</Link></li> 
           <li><Link to = "/about">About</Link></li>
           <li><Link to = "/projects">Projects</Link></li>
           <li><Link to = "/contact">Contact</Link></li>
        </ul>
      </nav>
    );
}