const errorHandler = (err, req, res, next) => {
    console.error(err);

    // Handle specific error messages
    if (err.message === 'Email already in use') {
        return res.status(409).json({
            message: err.message
        });
    }

    if (err.message === 'Invalid credentials') {
        return res.status(401).json({
            message: err.message
        });
    }

    res.status(500).json({
        message: 'Internal Server Error'
    });
};

module.exports = errorHandler;