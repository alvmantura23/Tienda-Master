const mysql = require("mysql2");
require("dotenv").config();

const bd = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

bd.connect((err) => {
  if (err) {
    console.error("Error de conexión a la baaaase de datos: " + err.stack);
    return;
  }
  console.log("Conexión establecida con la baaase de datos MySQL");
});

module.exports = bd;
