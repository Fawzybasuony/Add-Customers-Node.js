// صافحه الداتا بيز  ل مانجوو

const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// define the Schema (the structure of the article)
const articleSchema = new Schema({
  first_name: String,
  last_name: String,
  email: String,
  age: Number,
  phone_Numpor: Number,
  Country: String,
  Gender: String,
},{ timestamps: true });

// Create a model based on that schema
const ArticleDB = mongoose.model("Articleee", articleSchema);

// export the model
module.exports = ArticleDB;
