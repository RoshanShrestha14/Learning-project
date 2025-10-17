const listing = require("./models/listing.js");
const Review = require("./models/reviews.js");

module.exports.isLoggedIn = (req, res, next) => {
  if (!req.isAuthenticated()) {
    req.session.redirectUrl = req.originalUrl;
    req.flash("error", "You must be logged to make change !");
    return res.redirect("/login");
  }
  next();
};

module.exports.saveRedirectUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  }
  next();
};

module.exports.isOwner = async (req, res, next) => {
  let { id } = req.params;
  let listings = await listing.findById(id);
  if (!listings.owner.equals(res.locals.currUser._id)) {
    req.flash("error", "You don't have permission to make this change  ");
    return res.redirect(`/listing/${id}`);
  }
  next();
};

module.exports.isAuther = async (req, res, next) => {
  let { id, reviewId } = req.params;
  let review = await Review.findById(reviewId);
  if (!review.author.equals(res.locals.currUser._id)) {
    req.flash("error", "You dont have permission to make this change  ");
    return res.redirect(`/listing/${id}`);
  }
  next();
};
