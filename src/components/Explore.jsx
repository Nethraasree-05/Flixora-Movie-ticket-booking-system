import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Explore.css";
import movies2 from "../images/movies2.png";
import bkuf from "../images/bkuf.png";
import anbilavan from "../images/anbilavan.png";
import vas from "../images/vas.png";
import hi from "../images/hi.png";
import avengers from "../images/avengers.png";
import batha from "../images/batha.png";
import haiku from "../images/haiku.png";
import jailer2 from "../images/jailer2.png";
import cars from "../images/cars.png";
import obess from "../images/obess.png";
import om from "../images/om.png";
import rama from "../images/rama.png";
import ranabali from "../images/ranabali.png";
import scene from "../images/scene.png";
import sm from "../images/sm.png";
import sr from "../images/sr.png";
function Explore(){
    const navigate = useNavigate();
    const emovies=[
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
            },
            {
            id:"5",
            mname:"Avengers",
            ratings:"3.7",
            duration:"3hr01min",
            image:avengers
            },
            {
            id:"6",
            mname:"Batha",
            ratings:"4.0",
            duration:"2hr55min",
            image:batha
            },
            {
            id:"7",
            mname:"Haiku",
            ratings:"4.1",
            duration:"2hr33min",
            image:haiku
            },
            {
            id:"8",
            mname:"Jailer 2",
            ratings:"4.7",
            duration:"2hr55min",
            image:jailer2
            },
            {
            id:"9",
            mname:"Cars",
            ratings:"4.8",
            duration:"3hr10min",
            image:cars
            },
            {
            id:"10",
            mname:"Obesession",
            ratings:"4.5",
            duration:"2hr23min",
            image:obess
            },
            {
            id:"11",
            mname:"OM",
            ratings:"3.5",
            duration:"2hr22min",
            image:om
            },
            {
            id:"12",
            mname:"Ramayana",
            ratings:"4.7",
            duration:"3hr00min",
            image:rama
            },
            {
            id:"13",
            mname:"Ranabali",
            ratings:"4.3",
            duration:"2hr44min",
            image:ranabali
            },
            {
            id:"14",
            mname:"Scene",
            ratings:"3.9",
            duration:"2hr57min",
            image:scene
            },
            {
            id:"15",
            mname:"Spider-Man",
            ratings:"4.9",
            duration:"3hr11min",
            image:sm
            },
            {
            id:"16",
            mname:"Sita Ramam",
            ratings:"5",
            duration:"2hr59min",
            image:sr
            }

    ];
    return(
        <div className="whole">
            <nav className="navbar">
                <h2 className="queen">FLIXORA</h2>
            <div className="nav">
                 <Link to="/">Home</Link>
                 <Link to="/explore">Explore Movies</Link>
                 <Link to="/mybooking">My Booking</Link>
            </div>  
            </nav>
            <div className="big-image">
                  <img src={movies2} alt="big-image" />
            </div>
            <br />
            <div className="title">
                <h2>Availble Movies</h2>
                <h3>Choose your favourite movie</h3>
            </div>
             <div className="movies-shows">
                    {
                        emovies.map(function(movie){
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
    )
}
export default Explore;