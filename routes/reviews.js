const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn } = require("../login.js");
const { isAuther } = require("../login.js");

const reviewControllers = require("../controllers/review.js");
const validateReviews = require("../utils/validateReviews.js");

//reviews
router.post(
  "/:id/reviews",
  isLoggedIn,
  validateReviews,
  wrapAsync(reviewControllers.savingReview)
);

//review delete

router.delete(
  "/:id/reviews/:reviewId",
  isLoggedIn,
  isAuther,
  reviewControllers.destroy
);

module.exports = router;
