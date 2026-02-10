// ProjectList.js
import "../../app/globals.css";

import React from "react";

export default function ProjectList(
    { projects, updateStatus, status }) {
    // Filter projects by the given status
    const filteredProjects = projects.filter(
        project => project.status === status);

    return (
        <div className="column">
            <h2>{status} Projects</h2>
            {filteredProjects.length === 0 ? (
                <p> No projects in this section.</p>
            ) : (
                filteredProjects.map((project, index) => (
                    <div key={index} className="project">
                        <div>
                            <h3>{project.name}</h3>
                            <p>{project.description}</p>
                            <p>Due: {project.dueDate}</p>
                        </div>
                        <div>
                            <button onClick={() => updateStatus(project.id, "Pending")} disabled={project.status === "Pending"} className={`status-button \${project.status === "Pending" ? "active" : "inactive"}`} >
                                Pending
                            </button>
                            <button onClick={() => updateStatus(project.id, 'Active')} disabled={project.status === 'Active'} className={`status-button \${project.status === 'Active' ? 'active' : 'inactive'}`} >
                                Active
                            </button>
                            < button onClick={() => updateStatus(project.id, "Done")} disabled={project.status === "Done"} className={`status-button \${project.status === "Done" ? "active" : "inactive"}`} >
                                Done
                            </button>
                        </div>
                    </div>
                ))
            )}
        </div>
    )
}