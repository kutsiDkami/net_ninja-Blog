const express = require("express");
const router = express.Router();

//? Routes || Rotalar
router.get("", (req, res) => {
 const locals ={
    title: "Nodejs Blog",
    description: "Blog with Node.js, Express & MongoDB"
 }

  res.render("index",{locals});
});

router.get("/about", (req, res) => {
  res.render("about");
});
module.exports = router;
