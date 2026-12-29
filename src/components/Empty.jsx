import { Link } from "react-router-dom";
import Navbar from "./Navbar";

function Empty({ text }) {
    return (
        <>
            <Navbar />
            <div className="empty">
                <h2>{text}</h2>
                <Link to="/explore" className="btn">Choose a movie</Link>
            </div>
        </>
    );
}
export default Empty;
