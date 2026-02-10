// Page.js
// src/app/page.js
"use client";
import React, { useState } from "react";
import ProjectForm from "./components/ProjectForm";
import ProjectList from "./components/ProjectList";
import "./globals.css"; // Import global styles
import styles from "./components/Home.module.css";

export default function Home() {
    const [projects, setProjects] = useState([]);

    const addProject = (project) => {
        // Add a unique ID to each project
        const newProject
            = { ...project, id: projects.length + 1 };
        setProjects([...projects, newProject]);
    };

    const updateStatus = (id, newStatus) => {
        const updatedProjects = projects.map(
            project => project.id === id ? {
                ...project,
                status: newStatus
            }
                : project);
        setProjects(updatedProjects);
    };

    return (
        <>
            <div className={styles.header}>
                <img src="logo.png" alt="Logo" className={
                    styles.logo} />
                <h1 className={styles.title}>Project Management Tool</h1>
            </div>
            <div className="container">

                <div className="form-container">
                    <ProjectForm addProject={addProject} />
                </div>
                <div className="projects-container">
                    <ProjectList projects={projects} updateStatus={updateStatus} status="Pending" />
                    <ProjectList projects={projects} updateStatus={updateStatus} status="Active" />
                    <ProjectList projects={projects} updateStatus={updateStatus} status="Done" />
                </div>
            </div>
        </>
    );
}