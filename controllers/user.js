const {v4: uuidv4} = require("uuid");
const User = require("../models/user");
const {setUser} = require("../service/auth");
async function handleUserSignup(req, res) {
    try {
        const { fullName, email, password } = req.body;

        await User.create({
            name: fullName,
            email,
            password,
        });

        return res.render("dashboard");
    } catch (error) {
        console.error(error);
        return res.status(400).send(error.message);
    }
}

async function handleUserLogin(req, res) {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).send("User not found");
        }

        if (user.password !== password) {
            return res.status(401).send("Invalid password");
        }
        const token = setUser(user);
        res.cookie("uId", token);
        return res.render("dashboard");
    } catch (error) {
        console.error(error);
        return res.status(500).send(error.message);
    }
}

module.exports = {
    handleUserSignup,
    handleUserLogin,
};