import React from "react";

function SocialLinks() {
  return (
    <section className="py-5 bg-dark text-white">

      <div className="container text-center">

        <h2 className="fw-bold mb-4">
          GitHub & LinkedIn
        </h2>

        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
          className="btn btn-light btn-lg me-2 mb-2"
        >
          <i className="bi bi-github me-2"></i>
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary btn-lg mb-2"
        >
          <i className="bi bi-linkedin me-2"></i>
          LinkedIn
        </a>

      </div>

    </section>
  );
}

export default SocialLinks;