const mongoose = require("mongoose");

async function connect() {
    try {
        await mongoose.connect(process.env.ATLAS_URI, {
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000
        });

        console.log("Database Connected ✅");

        // 🔥 IMPORTANT DEBUG INFO
        console.log("Connected DB Name:", mongoose.connection.name);
        console.log("Connected DB Host:", mongoose.connection.host);

    } catch (error) {
        console.log("Database Connection Error ❌:", error.message);
        process.exit(1);
    }

    mongoose.connection.on("disconnected", () => {
        console.log("MongoDB Disconnected ❌");
    });

    mongoose.connection.on("reconnected", () => {
        console.log("MongoDB Reconnected ✅");
    });

    mongoose.connection.on("error", (err) => {
        console.log("MongoDB Error:", err.message);
    });
}

module.exports = connect;