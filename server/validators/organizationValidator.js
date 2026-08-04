const validateOrganization = (req, res, next) => {

    const {

        name,

        email,

        businessType,

        phone

    } = req.body;

    if (!name || name.trim().length < 3) {

        return res.status(400).json({

            success: false,

            message: "Organization name must be at least 3 characters."

        });

    }

    if (!email) {

        return res.status(400).json({

            success: false,

            message: "Email is required."

        });

    }

    if (!phone) {

        return res.status(400).json({

            success: false,

            message: "Phone number is required."

        });

    }

    if (!businessType) {

        return res.status(400).json({

            success: false,

            message: "Business Type is required."

        });

    }

    next();

};

module.exports = validateOrganization;