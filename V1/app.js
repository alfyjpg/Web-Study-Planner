const express = require("express");
const app = express();
const routes = require("./routes/routes")

app.set("view engine", "ejs");
app.set("views", "views");

app.use(express.static("public"));

app.use(express.urlencoded({ extended: false }));


app.use(routes);




app.listen(8123, function () {

    console.log("Ich lasuche auf http://localhost:8123/index");

})