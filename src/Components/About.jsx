import React from "react";

function About() {
  return (
    <section id="about" className="py-5 ">

      <div className="container">

        <h2 className="section-title text-center mb-5 mt-5">
          About Me
        </h2>

        <div className="row justify-content-center">

          <div className="col-12 col-md-9">

            <div className="card border-0 shadow-sm">

              <div className="card-body p-4 p-md-5">

                <p className="lead">
                  I am a passionate Full Stack Developer and
                  B.Sc. Information Technology graduate.
                </p>

                <p>
                  I enjoy creating modern and responsive web
                  applications using frontend and backend
                  technologies.
                </p>

                <p className="mb-0">
                  I am continuously learning new technologies
                  and looking for opportunities to improve my
                  technical skills and contribute to
                  real-world projects.
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;