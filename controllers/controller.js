const employee = require("../models/model");

// Show Form
exports.showForm = (req, res) => {

    res.render("form");

};

// Add 
exports.addemp = (req, res) => {

    employee  .insertemp(req.body, (err) => {

        if (err) throw err;

        res.redirect("/employes");

    });

};

// Show 
exports.showemp = (req, res) => {

    employee .getemp((err, result) => {

        if (err) throw err;

        res.render("result", {
            employees: result
        });

    });

};

// Delete Registration
exports.deleteemp = (req, res) => {

    employee .delemp(req.params.id, (err) => {

        if (err) throw err;

        res.redirect("/employes");

    });

};

// Edit Page
exports.editemp = (req, res) => {

    employee .getsingleemp(req.params.id, (err, result) => {

        if (err) throw err;

        res.render("edit", {
            employees: result[0]
        });

    });

};

// Update Registration
exports.updateemp = (req, res) => {

    employee  .updateemp (

        req.params.id,

        req.body,

        (err) => {

            if (err) throw err;

            res.redirect("/employes");

        }

    );

};

//search
exports.searchemp = (req, res) => {

    const keyword = req.query.keyword;

    employee .search(keyword, (err, results) => {

        if (err) throw err;

        res.render("result", {
            employees: results
        });

    });

};