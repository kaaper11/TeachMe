const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/twoja_baza', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log(`✅ Połączono z MongoDB: ${conn.connection.host}`);
    } catch (error) {
        console.error(`❌ Błąd połączenia z MongoDB: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;
