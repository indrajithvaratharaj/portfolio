import React from "react";
import propic from "../assets/profile.png"

function Home() {
  return (
    <section id="home" className="home-section">
      <div className="container">
        <div className="row align-items-center min-vh-100">
          <div className="col-12 col-md-7 text-center text-md-start">
            <p className="text-primary fw-bold mb-2"> HELLO, I'M</p>
            <h1 className="display-3 fw-bold"> INDRAJITH V</h1>
            <h2 className="text-secondary"> Full Stack Developer </h2>
            <p className="lead mt-3">
              I am a passionate Full Stack Developer and
              B.Sc. Information Technology graduate. I enjoy
              building modern, responsive and user-friendly
              web applications.
            </p>
            <div className="mt-4">
              <a href="#projects"
                className="btn btn-primary btn-lg me-2 mb-2">
                View Projects
              </a>
            </div>
          </div>
          <div className="col-12 col-md-5 text-center mt-5 mt-md-0">
            <div className="profile-circle mx-auto shadow" >
              <img className="rounded-circle" style={{height:"250px",width:"250px"}} src={propic} alt="" />
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}

export default Home;