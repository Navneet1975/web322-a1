/********************************************************************************
*  WEB322 – Assignment 01
*  
*  I declare that this assignment is my own work in accordance with Seneca's
*  Academic Integrity Policy:
*  https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
*  
*  Name: Navneet Singh
*  Student ID: 111837241
*  Date: Today’s Date
********************************************************************************/

const express = require("express");
const projectData = require("./modules/projects");

const app = express();
const PORT = process.env.PORT || 8080;

// Initialize project data first
projectData.initialize().then(() => {

  // Route 1: Home
  app.get("/", (req, res) => {
    res.send("Assignment 1: Navneet Singh - 111837241");
  });

  // Route 2: Return all projects
  app.get("/solutions/projects", (req, res) => {
    projectData.getAllProjects()
      .then(data => res.json(data))
      .catch(err => res.send(err));
  });

  // Route 3: Demo - project by ID
  app.get("/solutions/projects/id-demo", (req, res) => {
    projectData.getProjectById(9) // example project ID
      .then(data => res.json(data))
      .catch(err => res.send(err));
  });

  // Route 4: Demo - projects by sector
  app.get("/solutions/projects/sector-demo", (req, res) => {
    projectData.getProjectsBySector("agriculture") // partial sector name
      .then(data => res.json(data))
      .catch(err => res.send(err));
  });

  // Start the server
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });

}).catch(err => {
  console.log("Error initializing project data:", err);
});
