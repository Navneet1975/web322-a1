// modules/projects.js

// Load the JSON data files
const projectData = require("../data/projectData");
const sectorData = require("../data/sectorData");

let projects = [];

// Initialize: fill the projects array
function initialize() {
  return new Promise((resolve, reject) => {
    try {
      projects = projectData.map(p => {
        // Find the matching sector
        const sectorObj = sectorData.find(s => s.id === p.sector_id);
        return {
          ...p,
          sector: sectorObj ? sectorObj.sector_name : "Unknown"
        };
      });
      resolve();
    } catch (err) {
      reject("Error initializing project data: " + err);
    }
  });
}

// Return all projects
function getAllProjects() {
  return new Promise((resolve, reject) => {
    if (projects.length > 0) {
      resolve(projects);
    } else {
      reject("No projects available");
    }
  });
}

// Return a project by ID
function getProjectById(projectId) {
  return new Promise((resolve, reject) => {
    const proj = projects.find(p => p.id === projectId);
    if (proj) {
      resolve(proj);
    } else {
      reject("Unable to find requested project");
    }
  });
}

// Return projects by sector (case-insensitive, partial match allowed)
function getProjectsBySector(sector) {
  return new Promise((resolve, reject) => {
    const found = projects.filter(p =>
      p.sector.toLowerCase().includes(sector.toLowerCase())
    );
    if (found.length > 0) {
      resolve(found);
    } else {
      reject("Unable to find requested projects");
    }
  });
}

// Export the functions as a module
module.exports = {
  initialize,
  getAllProjects,
  getProjectById,
  getProjectsBySector
};
