
const bd = require('./bd');
const multer = require('multer');
const path = require('path');

const obtenerIDZapatillaTalla = (nombre, talla, callback) => {
  // Buscar el ID de Zapatilla basado en el nombre
  const sqlZapatilla = 'SELECT ID FROM zapatilla WHERE Modelo = ?';
  bd.query(sqlZapatilla, [nombre], (err, resultsZapatilla) => {
    if (err) {
      return callback(err);
    }
    if (resultsZapatilla.length === 0) {
      return callback(new Error(`No se encontró ID de Zapatilla para el nombre ${nombre}`));
    }
    const idZapatilla = resultsZapatilla[0].ID;

    // Buscar el ID de Talla basado en la talla
    const sqlTalla = 'SELECT ID FROM talla WHERE Talla = ?';
    bd.query(sqlTalla, [talla], (err, resultsTalla) => {
      if (err) {
        return callback(err);
      }
      if (resultsTalla.length === 0) {
        return callback(new Error(`No se encontró ID de Talla para la talla ${talla}`));
      }
      const idTalla = resultsTalla[0].ID;

      // Buscar el ID_Zapatilla_Talla basado en ID_Zapatilla e ID_Talla
      const sqlZapatillaTalla = 'SELECT ID FROM zapatilla_talla WHERE ID_Zapatilla = ? AND ID_Talla = ?';
      bd.query(sqlZapatillaTalla, [idZapatilla, idTalla], (err, resultsZapatillaTalla) => {
        if (err) {
          return callback(err);
        }
        if (resultsZapatillaTalla.length === 0) {
          return callback(new Error(`No se encontró ID_Zapatilla_Talla para Zapatilla ID ${idZapatilla} y Talla ID ${idTalla}`));
        }
        callback(null, resultsZapatillaTalla[0].ID);
      });
    });
  });
};
module.exports = { obtenerIDZapatillaTalla };


// Configuración de Multer para guardar imágenes
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const marcaProducto = req.body.marcaProducto || 'default';
    const dir = path.join(__dirname, './public/img/zapatillas', marcaProducto);
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, `${uniqueSuffix}-${file.originalname}`);
  }
});

const upload = multer({ storage: storage });

// Exporta el middleware de Multer y cualquier otra función
module.exports = {
  obtenerIDZapatillaTalla,
  upload
};