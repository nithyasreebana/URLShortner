const { nanoid } = require("nanoid");
const URL = require("../models/url");

async function handleGenerateNewShortURL(req, res) {
    const body = req.body;
    const redirectUrl = body.redirectUrl || body.url;

    if (!redirectUrl) {
        return res.status(400).json({
            error: "URL is required",
        });
    }

    const shortID = nanoid(8);
    await URL.create({
        shortID: shortID,
        redirectUrl: redirectUrl,
        visitHistory: [],
        createdBy: req.user._id,   // <-- ADD THIS
    });

    const allUrls = await URL.find({
        createdBy: req.user._id,
    });

    /*return res.render("home", {
        id: shortID,
        urls: allUrls,
    });*/
    return res.render("dashboard",{id: shortID,
        urls: allUrls,});
}

async function handleGetAnalytics(req, res) {
    const shortID = req.params.shortID;
    const result = await URL.findOne({ shortID });

    if (!result) {
        return res.status(404).json({
            error: "Short URL not found",
        });
    }

    return res.json({
        totalClicks: result.visitHistory.length,
        analytics: result.visitHistory,
    });
}

module.exports = {
    handleGenerateNewShortURL,
    handleGetAnalytics,
};