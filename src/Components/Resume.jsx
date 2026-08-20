import React from "react";

function Resume() {
  return (
    <section id="resume" className="py-5">

      <div className="container text-center ">

        <h2 className="section-title mb-3 mt-5">
          Resume
        </h2>

        <p className="text-secondary mb-4">
          Download my resume to learn more about my
          education, skills and projects.
        </p>

        <div className="d-flex justify-content-center
          gap-2 flex-wrap">



          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline-primary btn-lg"
          >
            <i className="bi bi-eye me-2"></i>
            View Resume
          </a>

          

          <a
            href="/resume.pdf"
            download="/resume.pdf"
            className="btn btn-primary btn-lg"
          >
            <i className="bi bi-download me-2"></i>
            Download Resume
          </a>

        </div>

      </div>

    </section>
  );
}

export default Resume;