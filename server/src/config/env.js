import dotenv from 'dotenv';
dotenv.config();
const config = {
port: process.env.PORT || 5000,
mongoURI: process.env.MONGO_URI,
jwtSecret: process.env.JWT_SECRET,
admin: {
email: process.env.ADMIN_EMAIL,
password: process.env.ADMIN_PASSWORD,
},
};
export default config;