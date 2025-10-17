const User = require("../models/user.js");

module.exports.signup = async (req, res) => {
  try {
    let { username, email, password } = req.body;
    const newUser = new User({ username, email });
    const registeredUser = await User.register(newUser, password);

    req.login(registeredUser, (err) => {
      if (err) {
        next(err);
      }
      let RedirectUrl = res.locals.redirectUrl || "/listing";

      req.flash("success", "Welcome to WanderLust");
      res.redirect(RedirectUrl);
    });
  } catch (e) {
    req.flash("error", e.message);
    res.redirect("/signup");
  }
};

module.exports.loginpage = (req, res) => {
  res.render("users/login.ejs");
};

module.exports.oldAuthentication = async (req, res) => {
  let RedirectUrl = res.locals.redirectUrl || "/listing";

  req.flash("success", "Welcome Back to WanderLust");
  res.redirect(RedirectUrl);
};

module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }

    req.flash("success", "you are successfully logout");
    res.redirect("/listing");
  });
};
