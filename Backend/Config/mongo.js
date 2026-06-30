const mongoose = require("mongoose");

const uri = "mongodb+srv://jareeshacherkot_db_user:footballTalent@cluster0.gzxb2ts.mongodb.net/?appName=Cluster0";

const connection = async () => {
  try {
    await mongoose.connect(uri);

    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.log("MongoDB Connection Error:", error.message);
  }
};

module.exports = connection;