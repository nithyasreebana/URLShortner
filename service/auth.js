const jwt = require('jsonwebtoken');
const secret = "Nithya@1234";
function setUser(user) {
    return jwt.sign(
        {
            _id: user._id,
            name: user.name,
            email: user.email,
        },
        secret
    );
}


function getUser(token) {
    try {
        const decoded = jwt.verify(token, secret);
        return decoded;
    } catch (error) {
        return null;
    }   
}

module.exports = {
    setUser,
    getUser,
};