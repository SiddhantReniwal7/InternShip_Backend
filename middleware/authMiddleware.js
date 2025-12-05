function isLoggedIn(req, res, next) {
    const email = req.headers.email;

    if (!email) {
        return res.status(401).json({
            message: "Login required!"
        });
    }

    req.email = email; // store for easy use
    next();
}

module.exports = isLoggedIn;
