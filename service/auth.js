const jwt = require("jsonwebtoken");

const secret = "aman@2222";

function setUser(user){
    return jwt.sign(
        {
            _id: user._id,                //token is made
            email: user.email,
        },
        secret
    );
}

function getUser(token){
    if(!token) return null;

    try{
        return jwt.verify(token, secret);
    } catch(err){
        return null;
    }
}

module.exports = {
    setUser,
    getUser,
};