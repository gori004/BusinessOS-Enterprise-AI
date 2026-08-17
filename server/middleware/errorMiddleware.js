const errorMiddleware = (err, req, res, next) => {

    console.error(err);

    res.status(err.statusCode || 500).json({

        success: false,

        message: err.message || "Internal Server Error",

        ...(process.env.NODE_ENV !== "production" && {

            stack: err.stack

        })

    });

};

module.exports = errorMiddleware;