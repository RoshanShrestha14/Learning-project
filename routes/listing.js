const express = require("express");
const router = express.Router();
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn } = require("../login.js");
const { isOwner } = require("../login.js");
const validateListing = require("../utils/validatingListing.js");

const lisitngControllers = require("../controllers/listing.js");

router
  .route("/")
  .get(wrapAsync(lisitngControllers.index))

  .post(
    isLoggedIn,
    validateListing,
    upload.single("listing[image]"),
    wrapAsync(lisitngControllers.createNew)
  );

router.get("/new", isLoggedIn, lisitngControllers.new);
router
  .route("/:id")
  .get(wrapAsync(lisitngControllers.show))
  .put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    wrapAsync(lisitngControllers.putEdit)
  )
  .delete(isLoggedIn, isOwner, lisitngControllers.delete);

//individual data route

router.get("/:id/edit", isLoggedIn, isOwner, lisitngControllers.edit);
//updating route

router;

module.exports = router;
