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


projectData.initialize().then(() => {

 
  app.get("/", (req, res) => {
    res.send("Assignment 1: Navneet Singh - 111837241");
  });


  app.get("/solutions/projects", (req, res) => {
    projectData.getAllProjects()
      .then(data => res.json(data))
      .catch(err => res.send(err));
  });


  app.get("/solutions/projects/id-demo", (req, res) => {
    projectData.getProjectById(9)
      .then(data => res.json(data))
      .catch(err => res.send(err));
  });


  app.get("/solutions/projects/sector-demo", (req, res) => {
    projectData.getProjectsBySector("agriculture")
      .then(data => res.json(data))
      .catch(err => res.send(err));
  });


  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });

}).catch(err => {
  console.log("Error initializing project data:", err);
});
