const express = require("express");

const router = express.Router();

const empController = require("../controllers/controller");

// Home Page
router.get("/", empController.showForm);

// Insert
router.post("/submit", empController.addemp);

// Show All 
router.get("/employes", empController.showemp);

// Delete 
router.get("/delete/:id", empController.deleteemp);

// Edit 
router.get("/edit/:id", empController.editemp);

// Update 
router.post("/update/:id", empController.updateemp);

//search
router.get("/search", empController.searchemp);

module.exports = router;