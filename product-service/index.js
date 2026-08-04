require("dotenv").config();
const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');
const port = process.env.PORT;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("/api/auth", routes)
app.use("/api/job", jobRoutes)
app.listen(port, () => {
    connection()
    console.log(`Example app listening on port ${port}`)
})