require("dotenv").config();

const express = require("express");
const path = require("path");

const helmet = require("helmet");
const cors = require("cors");
const compression = require("compression");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");

const connectDB = require("./config/db");


const swaggerUI = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

// =========================
// Routes
// =========================

const authRoutes = require("./routes/authRoutes");
const organizationRoutes = require("./routes/organizationRoutes");
const productRoutes = require("./routes/productRoutes");
const customerRoutes = require("./routes/customerRoutes");
const supplierRoutes = require("./routes/supplierRoutes");
const purchaseRoutes = require("./routes/purchaseRoutes");
const salesRoutes = require("./routes/salesRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const invoiceRoutes = require("./routes/invoiceRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const reportRoutes = require("./routes/reportRoutes");
const analyticsRoutes = require("./routes/salesAnalyticsRoutes");
const ledgerRoutes = require("./routes/ledgerRoutes");

const errorMiddleware =
    require("./middleware/errorMiddleware");

 
// =========================
// App
// =========================

const app = express();


// =========================
// Security Middleware
// =========================

app.use(helmet());

app.use(cors());

app.use(compression());

app.use(morgan("dev"));


// =========================
// Rate Limiter
// =========================

const limiter = rateLimit({

    windowMs: 15 * 60 * 1000,

    max: 100,

    standardHeaders: true,

    legacyHeaders: false,

    message: {

        success: false,

        message:
            "Too many requests. Please try again later."

    }

});

app.use(limiter);


// =========================
// Body Parser
// =========================

app.use(express.json());

app.use(
    express.urlencoded({
        extended: true
    })
);


// =========================
// Static Files
// =========================

app.use(
    "/uploads",
    express.static(
        path.join(__dirname, "uploads")
    )
);


// =========================
// Swagger
// =========================

app.use(
    "/api-docs",
    swaggerUI.serve,
    swaggerUI.setup(swaggerSpec)
);


// =========================
// Health Check
// =========================

app.get(
    "/health",
    (req, res) => {

        res.status(200).json({

            success: true,

            message:
                "BusinessOS Enterprise API is Healthy"

        });

    }
);


// =========================
// Home
// =========================

app.get(
    "/",
    (req, res) => {

        res.send(
            "🚀 BusinessOS Enterprise API Running"
        );

    }
);


// =========================
// API Routes
// =========================

app.use(
    "/auth",
    authRoutes
);

app.use(
    "/organizations",
    organizationRoutes
);

app.use(
    "/products",
    productRoutes
);

app.use(
    "/customers",
    customerRoutes
);
 
app.use(
    "/suppliers",
    supplierRoutes
);

app.use(
    "/purchases",
    purchaseRoutes
);

app.use(
    "/sales",
    salesRoutes
);
app.use(
    "/ledger", 
     ledgerRoutes
    );

app.use(
    "/expenses",
    expenseRoutes
);

app.use(
    "/dashboard",
    dashboardRoutes
);

app.use(
    "/invoices",
    invoiceRoutes
);

app.use(
    "/notifications",
    notificationRoutes
);

app.use(
    "/reports",
    reportRoutes
);

app.use(
    "/analytics",
    analyticsRoutes
);


// =========================
// 404 Handler
// =========================

app.use(
    (req, res) => {

        res.status(404).json({

            success: false,

            message:
                "API Route Not Found"

        });

    }
);


// =========================
// Global Error Handler
// =========================

app.use(errorMiddleware);


// =========================
// Server Start
// =========================

const PORT =
    process.env.PORT || 5000;


const startServer = async () => {

    try {

        console.log(
            "⏳ Connecting to MongoDB..."
        );


        await connectDB();


        console.log(
            "✅ MongoDB Connected"
        );


        app.listen(
            PORT,
            () => {

                console.log(
                    `🚀 Server running on port ${PORT}`
                );

            }
        );


    } catch (error) {

        console.error(
            "❌ Server Startup Failed:"
        );

        console.error(error);

        process.exit(1);

    }

};


startServer();