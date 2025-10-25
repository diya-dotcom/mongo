const config = {
  mongoURI: process.env.MONGO_URI || 'YOUR_MONGODB_ATLAS_CONNECTION_URI',
  port: process.env.PORT || 3000,
};

module.exports = config;