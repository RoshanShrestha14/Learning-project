const mongoose = require("mongoose");
const initData = require("./data (1).js");
const listing = require("../models/listing.js");

main()
  .then(() => {
    console.log("connected to db");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wander_lust");
}
const initDb = async () => {
  await listing.deleteMany({});
  initData.data = initData.data.map((obj) => ({
    ...obj,
    owner: "68a2c43c94c64dc3bee63b66",
  }));
  await listing.insertMany(initData.data);
  console.log("data initialize");
};
initDb();
