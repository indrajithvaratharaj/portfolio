import React from "react";

function Education() {
  return (
    <section id="education" className="py-5 bg-light">

      <div className="container">

        <h2 className="section-title text-center mb-5 mt-5">
          Education
        </h2>

        <div className="row justify-content-center">

          <div className="col-12 col-md-8">

            <div className="card border-0 shadow-sm">

              <div className="card-body p-4">

                <div className="d-flex align-items-start">

                  <i className="bi bi-mortarboard-fill
                    text-primary fs-1 me-3">
                  </i>

                  <div>

                    <h4 className="fw-bold">
                      B.Sc. Information Technology
                    </h4>

                    <h6 className="text-primary">
                      Mary Matha College of Arts and Science
                    </h6>

                    <p className="mb-2">
                      Periyakulam, Tamil Nadu
                    </p>

                    <span className="badge text-bg-dark me-2">
                      Graduation: 2026
                    </span>

                    <span className="badge text-bg-primary">
                      CGPA: 8.5
                    </span>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Education;