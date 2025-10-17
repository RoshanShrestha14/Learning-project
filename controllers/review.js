const review = require("../models/reviews.js");
const listing = require("../models/listing.js");

module.exports.savingReview = async (req, res) => {
  let { id } = req.params;
  const cId = await listing.findById(id);
  let newRev = new review(req.body.review);
  newRev.author = req.user._id;

  cId.reviews.push(newRev);
  await newRev.save();
  await cId.save();

  req.flash("success", "Review Added");
  res.redirect(`/listing/${id}`);
};

module.exports.destroy = async (req, res) => {
  let { id, reviewId } = req.params;
  // Remove reference to review in listing
  await listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  // Delete the actual review
  await review.findByIdAndDelete(reviewId);
  req.flash("success", "Review Deleted");
  res.redirect(`/listing/${id}`);
};
