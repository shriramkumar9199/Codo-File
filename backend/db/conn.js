const mongoose = require('mongoose');
const DB = process.env.DB;

if (!DB) {
    console.error('MongoDB connection string is not defined in environment variables');
    process.exit(1);
}

mongoose.connect(DB, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000
})
.then(() => {
    console.log('Database Connected Successfully!');
}) 
.catch((err) => {
    console.error('Error connecting to MongoDB:', err.message);
    process.exit(1);
});

module.exports = mongoose.connection;