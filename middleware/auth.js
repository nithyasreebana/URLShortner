const {getUser} = require("../service/auth");

async function restrictToLoggedinUsersInly(req, res, next) {
    const sessionId = req.cookies.uId;

    if (!sessionId) {
        return res.redirect("/login");
    }

    const user = getUser(sessionId);

    //console.log("Decoded User:", user);

    if (!user) {
        return res.redirect("/login");
    }

    req.user = user;

    next();
}

async function checkAuth(req, res, next) {
    const sessionId = req.cookies?.uId;
    const user = getUser(sessionId);
    req.user = user;
    next();
}
module.exports = {
    restrictToLoggedinUsersInly,
    checkAuth,
};  