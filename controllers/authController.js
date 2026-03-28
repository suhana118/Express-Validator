exports.signup = (req, res) => {
    res.status(201).json({
        success: true,
        message: "Signup successful",
        data: req.body
    })
}

exports.login = (req, res) => {
    res.json({
        success: true,
        message: "Login successful"
    });
};