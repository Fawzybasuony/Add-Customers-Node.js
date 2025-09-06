const express = require("express");
require("dotenv").config();
const app = express();

const port = process.env.PORT || 3001;
///////////////mango الاتصال لقواعد البيانات
const mongoose = require("mongoose");
app.use(express.urlencoded({ extended: true }));
//
const birds = require("./router/All_router");
app.set("view engine", "ejs");
app.use(express.static("public"));

// _method delete
var methodOverride = require("method-override");
app.use(methodOverride("_method"));
//////// auto refrech
{
  const path = require("path");
  const livereload = require("livereload");
  const liveReloadServer = livereload.createServer();
  liveReloadServer.watch(path.join(__dirname, "public"));
  const connectLivereload = require("connect-livereload");
  app.use(connectLivereload());
  liveReloadServer.server.once("connection", () => {
    setTimeout(() => {
      liveReloadServer.refresh("/");
    }, 100);
  });
}
/////////////////

/////////////// Mongoo  الاتصال بقواعد البيانات
mongoose
  .connect(process.env.DB_URL)
  .then(() => {
    app.listen(port, () => {
      console.log(`http://localhost:${port}/`);
    });
  })
  .catch((error) => {
    console.log(error + "mango not connected");
  });

app.use(birds);
