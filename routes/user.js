const express = require("express");

const passport = require("passport");
const wrapAsync = require("../utils/wrapAsync.js");
const { saveRedirectUrl } = require("../login.js");
const userControllers = require("../controllers/user.js");
const router = express.Router();

router
  .route("/signup")
  .get((req, res) => {
    res.render("users/signup.ejs");
  })
  .post(saveRedirectUrl, wrapAsync(userControllers.signup));

router
  .route("/login")
  .get(userControllers.loginpage)
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    userControllers.oldAuthentication
  );

router.get("/logout", userControllers.logout);
module.exports = router;
