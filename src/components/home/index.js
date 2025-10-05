import React from "react";
import  c1 from "./img/c1.jpg";
import  c2 from "./img/c2.jpg";
import  c3 from "./img/c3.jpg";
import  img1 from "./img/img1.jpg";
import "./index.css";

function Home() {
  return (
    <div className="container-fluid">
      {/* Carousel */}
      <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src={c1}
              className="d-block w-100"
              alt="City 1"
            />
          </div>
          <div className="carousel-item">
            <img
              src={c2}
              className="d-block w-100"
              alt="City 2"
            />
          </div>
          <div className="carousel-item">
            <img
              src={c3}
              className="d-block w-100"
              alt="City 3"
            />
          </div>
        </div>

        {/* Carousel Controls */}
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    <div className="row container mx-auto my-4 text-black">
        <div  className="col-6  ">
        < img className=" w-75 img1" src={img1}>
        </img>

        </div>
        <div  className="col-6 border">
        <div className="d-flex flex-column border justify-content-evenly h-100">
            <h1 className="display-4 text-danger fw-bold">Connect • Refer • Grow</h1>
            <p className="fw-semibold">
                Linksy is a modern networking platform built to help professionals connect meaningfully, share referrals, and grow together. Whether you're an entrepreneur, freelancer, or corporate professional — Linksy makes building trusted business relationships simple and effective.
            </p>
            <p className="fw-semibold">To empower professionals to grow their networks through genuine connections and verified referrals — turning opportunities into long-term success.</p>
        </div>

         </div>
    </div>



    </div>
  );
}

export default Home;
