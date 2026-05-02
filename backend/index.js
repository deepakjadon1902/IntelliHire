// import "dotenv/config";
// import express from "express";
// import cookieParser from "cookie-parser";
// import cors from "cors";
// import userRoutes from "./routes/user.route.js"
// import authRoutes from "./routes/auth.route.js";
// import companyRoute from "./routes/company.route.js";
// import jobRoute from "./routes/job.route.js"
// import applicationRoute from "./routes/application.route.js"
// import connectDB from "./utils/db.js";

// const app = express();


// // Tempary backend server
// // app.get("/home",(req,res)=>{
// //     return res.status(200).json({
// //         message:"I am comming from backend",
// //         success: true
// //     })
// // })

// app.use(express.json());
// app.use(express.urlencoded({extended:true}));
// app.use(cookieParser());

// const allowedOriginPatterns = [
//     /^http:\/\/localhost:\d+$/,
//     /^http:\/\/127\.0\.0\.1:\d+$/
// ];
// const clientUrl = process.env.CLIENT_URL;

// const corsOptions = {
//     origin: (origin, callback) => {
//         if (!origin) return callback(null, true);
//         if (clientUrl && origin === clientUrl) return callback(null, true);
//         const isLocalAllowed = allowedOriginPatterns.some((pattern) => pattern.test(origin));
//         if (isLocalAllowed) return callback(null, true);
//         return callback(new Error("Not allowed by CORS"));
//     },
//     credentials:true
// }
// app.use(cors(corsOptions));

// const PORT = process.env.PORT || 3000;

// app.use("/api/v1/user",userRoutes);
// app.use("/api/auth", authRoutes);
// app.use("/api/v1/company",companyRoute);
// app.use("/api/v1/job",jobRoute);
// app.use("/api/v1/application",applicationRoute);

// const startServer = async () => {
//     try {
//         await connectDB();
//         app.listen(PORT,()=>{
//             console.log("Server running at port",PORT);
//         });
//     } catch (error) {
//         console.error("Server startup failed");
//         process.exit(1);
//     }
// };

// startServer();



import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import userRoutes from "./routes/user.route.js";
import authRoutes from "./routes/auth.route.js";
import companyRoute from "./routes/company.route.js";
import jobRoute from "./routes/job.route.js";
import applicationRoute from "./routes/application.route.js";

import connectDB from "./utils/db.js";

const app = express();

/* Middlewares */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

/* Allowed Origins */
const allowedOriginPatterns = [
  /^http:\/\/localhost:\d+$/,
  /^http:\/\/127\.0\.0\.1:\d+$/
];

const clientUrl = process.env.CLIENT_URL;

/* CORS */
const corsOptions = {
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);

    if (clientUrl && origin === clientUrl) {
      return callback(null, true);
    }

    const isLocalAllowed = allowedOriginPatterns.some((pattern) =>
      pattern.test(origin)
    );

    if (isLocalAllowed) {
      return callback(null, true);
    }

    return callback(new Error("Not allowed by CORS"));
  },
  credentials: true
};

app.use(cors(corsOptions));

/* Test Route */
app.get("/", (req, res) => {
  res.send("Backend Running Successfully 🚀");
});

/* Routes */
app.use("/api/v1/user", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/v1/company", companyRoute);
app.use("/api/v1/job", jobRoute);
app.use("/api/v1/application", applicationRoute);

/* Port */
const PORT = process.env.PORT || 10000;

/* Start Server */
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();