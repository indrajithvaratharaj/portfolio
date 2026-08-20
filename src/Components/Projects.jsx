import React from "react";

function Projects() {

  const projects = [
    {
      title: "SMART GRADE",
      description:
        "ML Powered Academic Tracker with Trend Analysis. A web-based academic management system with student records, semester marks, arrear alerts and performance prediction.",
      technologies:
        "Python, Flask, SQLite, SQLAlchemy, Scikit-learn"
    },

    {
      title: "Expense Tracker",
      description:
        "A responsive expense management application for tracking budget, income and expenses.",
      technologies:
        "HTML, CSS, JavaScript"
    },

    {
      title: "Fish Shop Website",
      description:
        "A fish shop management website where admins can update stock and customers can place pickup orders.",
      technologies:
        "HTML, CSS, JavaScript"
    }
  ];

  return (
    <section id="projects" className="py-5 bg-light">

      <div className="container">

        <h2 className="section-title text-center mb-5 mt-2">
          Projects
        </h2>

        <div className="row g-4">

          {projects.map((project, index) => (

            <div
              className="col-12 col-md-6 col-lg-4"
              key={index}
            >

              <div className="card project-card
                border-0 shadow-sm h-100">

                <div className="card-body p-4">

                  <i className="bi bi-folder-fill
                    text-primary fs-1">
                  </i>

                  <h4 className="fw-bold mt-3">
                    {project.title}
                  </h4>

                  <p className="text-secondary">
                    {project.description}
                  </p>

                  <span className="badge text-bg-primary">
                    {project.technologies}
                  </span>

                </div>

                <div className="card-footer
                  bg-white border-0 p-4">

                  <button className="btn btn-outline-primary w-100">
                    View Project
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;