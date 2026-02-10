// ProjectForm.js
"use client";
import React, { useState } from "react";
// import "./globals.css";
import styles from "./Home.module.css";


export default function ProjectForm({ addProject }) {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("Pending");
    const [dueDate, setDueDate] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !description || !dueDate)
            return;

        addProject({ name, description, status, dueDate });
        setName("");
        setDescription("");
        setStatus("Pending");
        setDueDate("");
    };

    return (
        <div className={styles.formContainer}>
            <h2>Add New Project</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    className={styles.input}
                    placeholder="Project Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}/>
                <textarea
                    className={styles.input} placeholder="Description"
                    value={description} onChange
                    ={(e) => setDescription(e.target.value)} />
                <select
                    className={styles.input}
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="Pending">Pending</option> <option value="Active">Active</option>
                    <option value="Done">Done</option>
                </select>
                <input
                    type="date"
                    className={styles.input}
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                />
                <button type="submit" className={styles.button}>
                    Add Project</button>
            </form>
        </div>
    )
}