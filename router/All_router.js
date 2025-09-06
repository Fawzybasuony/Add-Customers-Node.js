const express = require("express");
const router = express.Router();
const ArticleDB = require("../models/Dataa");
//_method time
var moment = require("moment");

//ALL Git reqwst
router.get("/", (req, res) => {
  ArticleDB.find()
    .then((result) => {
      res.render("Home.ejs", { array: result, moment: moment });
    })
    .catch((err) => {
      console.log(err);
    });
});

////  Edit product
router.get("/edit/:id", (req, res) => {
  ArticleDB.findById(req.params.id)
    .then((result) => {
      res.render("user/edit", { active_page: "edit", arr: result });
      res.redirect("/");
    })
    .catch((error) => {
      error;
    });
});

////  Add product
router.get("/user/add.html", (req, res) => {
  res.render("user/add");
});

////  View product
router.get("/view/:id", (req, res) => {
  ArticleDB.findById(req.params.id)
    .then((result) => {
      res.render("user/view", {
        active_page: "view",
        arr: result,
        moment: moment,
      });
    })
    .catch((error) => {
      error;
    });
});

//// Post reqwst
router.post("/user/add.html", (req, res) => {
  ArticleDB.create(req.body)
    .then(() => {
      res.redirect("/");
    })
    .catch((eeeor) => {
      eeeor;
    });
});

//// search
router.post("/search", (req, res) => {
  let text = req.body.text_search.trim();
  ArticleDB.find({ $or: [{ first_name: text }, { last_name: text }] })
    .then((result) => {
      res.render("user/search", { active_page: "search", arr: result });
    })
    .catch((error) => {
      error;
    });
});

//// delete reqwst
router.delete("/edit/:id", (req, res) => {
  ArticleDB.deleteOne({ _id: req.params.id })
    .then((result) => {
      res.redirect("/");
    })
    .catch((err) => {
      console.log(err);
    });
});

//// put reqwst
router.put("/edit/:id", (req, res) => {
  ArticleDB.updateOne({ _id: req.params.id }, req.body)
    .then(() => {
      res.redirect("/");
    })
    .catch((error) => {
      error;
    });
});

module.exports = router;
