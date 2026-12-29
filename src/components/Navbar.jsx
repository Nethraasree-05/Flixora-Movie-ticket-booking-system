import { Link, NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <Link to="/" className="queen">FLIXORA</Link>
            <div className="nav">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/explore">Explore Movies</NavLink>
                <NavLink to="/mybooking">My Booking</NavLink>
            </div>
        </nav>
    );
}
export default Navbar;
