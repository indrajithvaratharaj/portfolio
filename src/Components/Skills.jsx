
import React from "react";

function Skills() {
  const skills = [
    {
      name: "HTML",
      icon: "bi bi-filetype-html",
      color: "text-danger"
    },
    {
      name: "CSS",
      icon: "bi bi-filetype-css",
      color: "text-primary"
    },
    {
      name: "JavaScript",
      icon: "bi bi-filetype-js",
      color: "text-warning"
    },
    {
      name: "React",
      icon: "bi bi-braces",
      color: "text-info"
    },
    {
      name: "Python",
      icon: "bi bi-filetype-py",
      color: "text-primary"
    },
    {
      name: "Bootstrap",
      icon: "bi bi-bootstrap",
      color: "text-primary"
    },
    {
      name: "MySQL",
      icon: "bi bi-database",
      color: "text-secondary"
    },
    {
      name: "MongoDB",
      icon: "bi bi-database-fill",
      color: "text-success"
    },
    {
      name: "Git & GitHub",
      icon: "bi bi-github",
      color: "text-dark"
    }
  ];

  return (
    <section id="skills" className="Skills-section py-5">
      <div className="container">

        <h2 className="section-title text-center mb-5 mt-4">
          Skills
        </h2>

        <div className="row g-3 d-flex justify-content-center">

          {skills.map((skill, index) => (
            <div
              className="col-6 col-md-4 col-lg-3"
              key={index}
            >

              <div className="card skill-card border-0 shadow-sm h-100">

                <div className="card-body text-center">

                  <i
                    className={`${skill.icon} ${skill.color} fs-2`}
                  ></i>

                  <h6 className="fw-bold mt-2 mb-0">
                    {skill.name}
                  </h6>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;

