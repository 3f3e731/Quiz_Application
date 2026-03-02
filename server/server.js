const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
require("dotenv").config();
const router = require("./router/route");

// import connection file
const connect = require("./database/conn");

const app = express();

// app middleware
app.use(morgan("tiny"));
app.use(cors());
app.use(express.json());

// application port
const port = process.env.PORT || 8080;

connect();

// routes
app.use('/api', router);

app.get('/', (req, res) => {
    res.send('Hello World');
})

connect().then(() => {
    try {
        app.listen(port, () => {
            console.log(`server is running on ${port}`);
        });
    }
    catch (error) {
        console.log("Cannot connect to the server");
    }
}).catch(error => {
    console.log("Invalid Database Connection");
})

