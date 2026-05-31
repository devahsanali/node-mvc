const errorHandler = (err, req, res, next) => {
    console.error(err);

    if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({
            message: 'Image must be 2MB or smaller'
        });
    }

    if (err.message === 'Only image files are allowed') {
        return res.status(400).json({
            message: err.message
        });
    }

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