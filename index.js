const express = require("express");
const connectDB = require("./connect");
const path = require("path");
const staticRouter = require("./routes/staticRouter");
const userRouter = require("./routes/user");
const urlRouter = require("./routes/url");
const URL = require("./models/url");
const cookieParser = require("cookie-parser");
const {restrictToLoggedinUsersInly,checkAuth} = require("./middleware/auth");

connectDB('mongodb://localhost:27017/short-url').then(() => {
    console.log("Connected to DB");
}).catch((err) => {
    console.log("Error connecting to DB", err);
});

const app = express();
app.use(cookieParser());
const port = 3000;

app.set("view engine", "ejs");
app.set("views", path.resolve(__dirname, "views"));

app.use(express.json());
app.use(express.urlencoded({extended : false}));

// Debug middleware
app.use((req, res, next) => {
    if (req.method === 'POST') {
        console.log(`POST ${req.path} - Body:`, req.body);
    }
    next();
});

app.use("/", checkAuth, staticRouter);
app.use("/user", userRouter);
app.use("/url",restrictToLoggedinUsersInly, urlRouter);

app.get("/signup", (req, res) => {
    return res.render("signup");
});

app.get("/login", (req, res) => {
    return res.render("login");
});

app.get("/:shortID", async (req, res) => {
    const shortID = req.params.shortID;
    const entry = await URL.findOneAndUpdate({shortID : shortID}, {$push : {visitHistory : {
        timestamp : Date.now()  
    }}});
    if(!entry) return res.status(404).json({error: "URL not found"});
    res.redirect(entry.redirectUrl);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
