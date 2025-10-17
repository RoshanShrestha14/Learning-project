const listing = require("../models/listing");
const review = require("../models/reviews.js");
const { listingSchema } = require("../schema.js");
const ExpressError = require("../utils/expressError.js");

module.exports.index = async (req, res) => {
  const allListings = await listing.find({});

  res.render("listings/index.ejs", { allListings });
};

module.exports.new = (req, res) => {
  res.render("listings/new.ejs");
};

module.exports.show = async (req, res) => {
  let { id } = req.params;
  const Reviews = await review.find();
  const listingsample = await listing
    .findById(id)
    .populate({
      path: "reviews",
      populate: {
        path: "author",
        model: "User", // ✅ Ensures correct populate
      },
    })
    .populate("owner");
  if (!listingsample) {
    req.flash("error", "listing you requested for doesn't exist !");
    return res.redirect("/listing");
  }

  res.render("listings/show.ejs", { listingsample, Reviews });
};

module.exports.createNew = async (req, res) => {
  let url = req.file.path;
  let filename = req.file.filename;
  const listingData = req.body.listing || req.body;
  console.log("this is req.body ");

  console.log(req.body);
  console.log("this is liststing Data", listingData);

  const result = listingSchema.validate(req.body || req.body.listing);

  if (result.error) {
    console.log("i am touched");
    throw new ExpressError(400, result.error);
  }
  const newListing = new listing(listingData);

  newListing.owner = req.user._id;
  newListing.image = { url, filename };
  console.log(newListing);

  await newListing.save();
  req.flash("success", "new listing created");

  // 🧭 Send response based on source
  if (req.headers.accept?.includes("application/json")) {
    res.status(201).json({ message: "Listing created", listing: newListing });
  } else {
    res.redirect("/listing");
  }
};

module.exports.edit = async (req, res) => {
  let { id } = req.params;
  const listingsample = await listing.findById(id);

  res.render("listings/edit.ejs", { listingsample });
};

module.exports.putEdit = async (req, res, next) => {
  let { id } = req.params;
  const existingListing = await listing.findById(id);
  const updatedData = {
    ...req.body.listing,
  };

  Object.assign(existingListing, req.body.listing);
  let result = listingSchema.validate(req.body);
  console.log(result);

  await listing.findByIdAndUpdate(id, updatedData);

  if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    existingListing.image = { url, filename };
    await existingListing.save();
  }
  req.flash("success", "listing edited");
  res.redirect("/listing");
};

module.exports.delete = async (req, res) => {
  let { id } = req.params;
  await listing.findByIdAndDelete(id);
  req.flash("success", "Listing Deleted");
  res.redirect("/listing");
};
