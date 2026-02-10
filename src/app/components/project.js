// project.js
import React from "react";
import styles from "../styles/Home.module.css";

const Project = ({ project }) => {
    const { title, description, dueDateTime } = project;

    return (<div className={styles.project}><h2>{
        title}</h2>
        <p>{description}</p><p>Due Date: {
            dueDateTime.toLocaleString()}</p>
    </div>);
};

export default Project;