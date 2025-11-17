const { Sequelize, DataTypes } = require("sequelize");
require('dotenv').config();

const db = new Sequelize({ 
    dialect: 'sqlite', 
    storage: `database/${process.env.DB_NAME}` || 'database/music_library.db', 
    logging: console.log
})

const Track = db.define("Track", {
  trackId: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  songTitle: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  artistName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  albumName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  genre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  duration: {
    type: DataTypes.INTEGER, // duration in seconds
  },
  releaseYear: {
    type: DataTypes.INTEGER,
  },
});

module.exports = { db, Track };

if (require.main === module) {
  (async () => {
    try {
      await db.authenticate();
      console.log("Connection to database successfull.");

      await db.sync({ force: true });
      console.log(`Database file created at: database/${process.env.DB_NAME}`);
    } catch (error) {
      console.error("Unable to connect to the database:", error);
    } finally {
      await db.close();
      console.log("Database connection closed.");
    }
  })();
}