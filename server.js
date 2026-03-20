const express = require("express"); 
const path = require("path");
const morgan = require("morgan");

const app = express();
const print = console.log;
const PORT_NUMBER = 8080;

const Category = require("./models/category");
const Event = require("./models/events");
const router = require("./routes/category");
const router2 = require("./routes/events");
const dbCategory = require("./routes/category");

app.use(express.urlencoded({ extended: true }));
app.use(express.static("node_modules/bootstrap/dist/css"));
app.use(express.static("images"));

app.engine("html", require("ejs").renderFile);
app.set("view engine", "html");


app.listen(PORT_NUMBER);


app.get("/", function (request, response) {
	response.sendFile(path.join(__dirname, "views", "index.html"));
});

const eventModule = require("./routes/events");
const categoryModule = require("./routes/category");

app.use('/', router);
app.use('/', categoryModule.router);
app.use('/', router2)
app.use('/', eventModule.router2);
