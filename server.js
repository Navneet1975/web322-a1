/********************************************************************************
*  WEB322 – Assignment 02
*  
*  I declare that this assignment is my own work in accordance with Seneca's
*  Academic Integrity Policy:
*  https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
*
*  Name: Navneet Singh
*  Student ID: 111837241
*  Date: 09 Nov 2025
********************************************************************************/

const path = require("path");
const express = require("express");
const projectData = require("./modules/projects");

const app = express();
const PORT = process.env.PORT || 8080;

/* ------------------------ Static assets --------------------- */
app.use("/css", express.static(path.join(__dirname, "public/css")));
app.use("/images", express.static(path.join(__dirname, "public/images")));

/* ------------------------ EJS setup ------------------------- */
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

/* ------------------------ Initialize data -------------------- */
let initialized = false;

app.use(async (req, res, next) => {
  try {
    if (!initialized) {
      await projectData.initialize();
      initialized = true;
    }
    next();
  } catch (err) {
    next(err);
  }
});

/* ------------------------ Routes ----------------------------- */
app.get("/", (req, res) => res.render("home"));
app.get("/about", (req, res) => res.render("about"));

app.get("/projects", async (req, res) => {
  try {
    const projects = await projectData.getAllProjects();
    res.render("projects", { projects });
  } catch (err) {
    res.status(500).send("Error loading projects");
  }
});

/* ------------------------ Start Server ----------------------- */
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
