import { NavLink } from "react-router-dom";

const Navbar = () => {
    return ( <>
    <nav className="navbar navbar-expand-sm navbar-light bg-light">
        <NavLink to="/definitions" className=" nav-link p-2" >Definitions</NavLink>
        <NavLink to="/synonyms" className=" nav-link p-2" >Synonyms</NavLink>
        <NavLink to="/antonyms" className=" nav-link p-2" >Antonyms</NavLink>
        
    </nav>
    </> );
}
 
export default Navbar;