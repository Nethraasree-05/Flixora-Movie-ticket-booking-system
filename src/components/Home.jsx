import Navbar from "./Navbar";
import React from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import movies1 from "../images/movies1.png";
import bkuf from "../images/bkuf.png";
import anbilavan from "../images/anbilavan.png";
import vas from "../images/vas.png";
import hi from "../images/hi.png";

function Home(){
    const navigate = useNavigate();
    const movies=[
        {
        id:"1",
        mname:"Bethlehem Kudumba Unit",
        ratings:"4.7",
        duration:"2hr43min",
        image:bkuf
        },
        {
        id:"2",
        mname:"Anbil Avan",
        ratings:"4.5",
        duration:"2hr54min",
        image:anbilavan
        },
        {
        id:"3",
        mname:"Vishwanath and Sons",
        ratings:"4.3",
        duration:"2hr34min",
        image:vas
        },
        {
        id:"4",
        mname:"Hi",
        ratings:"4.2",
        duration:"2hr30min",
        image:hi
}
];
    return(
        <div className="container">
            <Navbar />

            <div className="topic">
                <div className="left-content">
                    <h1>Movie Ticket</h1>
                    <h1>Booking System</h1>
               <div className="t1">
                    <h2>Book your favourite movie</h2>
                    <h2>Enjoy the show</h2>
               </div>
               </div>
            <div className="movie-image">
                    <img src={movies1} alt="movie poster" />
            </div>
            </div>
            <div className="pop-movies">
                <h2>Popular Movies</h2>
                  <div className="movies-shows">
                    {
                        movies.map(function(movie){
                            return(
                                <div className="show" key={movie.id}>
                                    <img src={movie.image} alt={movie.mname} />
                                    <hr />
                                    <h2>{movie.mname}</h2>
                                    <p>Rating:{movie.ratings}</p>
                                    <p>Duration:{movie.duration}</p>
                                    <button onClick={() => navigate("/timing", { state: { movie } })}>
                                      Visit Timing
                                    </button>
                                </div>
                        );}
                    )}
                  </div>
            </div>
        </div>
        
    )
}
export default Home;