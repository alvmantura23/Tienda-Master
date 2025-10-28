const bd = require("../bd");
const path = require("path");
const jwt = require("jsonwebtoken");
const { obtenerIDZapatillaTalla } = require("../utils");
const publicPath = path.join(__dirname, "../public");
require("dotenv").config();
const secret = process.env.JWT_SECRET;
const multer = require("multer");
const fetch = require("node-fetch");

exports.serveLoginPage = (req, res) => {
  res.sendFile(path.join(publicPath, "CUS-1.html"));
};

exports.registrarUsuario = (req, res) => {
  const { nombre, apellido, telefono, direccion, email, contraseña } = req.body;

  const sql =
    'INSERT INTO usuario (Nombre, Apellido, Telefono, Direccion, Email, contrasena, Fecha_Registro, Rol) VALUES (?, ?, ?, ?, ?, ?, NOW(), "usuario")';

  bd.query(
    sql,
    [nombre, apellido, telefono, direccion, email, contraseña],
    (error, results) => {
      if (error) {
        console.error("Error al insertar datos en la base de datos:", error);
        return res
          .status(500)
          .json({ mensaje: "Error al registrar el usuario" });
      }
      res.status(201).json({ mensaje: "Usuario registrado exitosamente" });
    }
  );
};

exports.iniciarSesion = (req, res) => {
  const { email, contraseña } = req.body;
  const sql =
    "SELECT ID, Nombre, Rol FROM usuario WHERE Email = ? AND contrasena = ?";
  bd.query(sql, [email, contraseña], (err, results) => {
    if (err) {
      console.error("Error al consultar la base de datos:", err);
      return res
        .status(500)
        .json({ error: "Error al consultar la base de datos" });
    }
    if (results.length > 0) {
      const user = results[0];
      const token = jwt.sign(
        { id: user.ID, nombre: user.Nombre, rol: user.Rol },
        secret,
        { expiresIn: "1h" }
      );
      res
        .status(200)
        .json({
          success: true,
          token,
          rol: user.Rol,
          message: "Inicio de sesión exitoso",
        });
    } else {
      res
        .status(401)
        .json({ success: false, message: "Usuario o contraseña incorrectos" });
    }
  });
};

exports.nombreUsuario = (req, res) => {
  const userId = req.userId;

  if (!userId) {
    return res.status(401).json({ error: "Usuario no autenticado" });
  }
  const sql = "SELECT Nombre FROM usuario WHERE ID = ?";
  bd.query(sql, [userId], (err, results) => {
    if (err) {
      console.error("Error al consultar la base de datos:", err);
      return res
        .status(500)
        .json({ error: "Error al consultar la base de datos" });
    }
    if (results.length > 0) {
      res.status(200).json({ nombre: results[0].Nombre });
    } else {
      res.status(404).json({ error: "Usuario no encontrado" });
    }
  });
};

exports.verifyToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader) {
    return res.status(403).json({ error: "No token provided" });
  }
  const token = authHeader.split(" ")[1];
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(500).json({ error: "Failed to authenticate token" });
    }
    req.userId = decoded.id;
    req.nombreUsuario = decoded.nombre;
    next();
  });
};

exports.obtenerImagenesMarca = (req, res) => {
  const sql = "SELECT ID, Imagen FROM marca";
  bd.query(sql, (err, results) => {
    if (err) {
      console.error("Error al consultar la base de datos:", err);
      return res
        .status(500)
        .json({ error: "Error al obtener las rutas de las imágenes" });
    }
    const rutas = results.map((row) => ({ id: row.ID, imagen: row.Imagen }));
    console.log("Rutas obtenidas:", rutas);
    res.json(rutas);
  });
};

exports.obtenerZapatillas = (req, res) => {
  const marcaId = req.query.marca;
  console.log(`ID de la marca recibido: ${marcaId}`);
  if (!marcaId || marcaId.trim() === "") {
    return res
      .status(400)
      .json({ error: "No se proporcionó el ID de la marca" });
  }
  const sql = "SELECT ID, Modelo, Imagen FROM zapatilla WHERE ID_Marca = ?";
  bd.query(sql, [marcaId], (err, results) => {
    if (err) {
      console.error("Error al consultar la base de datos:", err);
      return res.status(500).json({ error: "Error al obtener los productos" });
    }
    const zapatillas = results.map((row) => ({
      id: row.ID,
      modelo: row.Modelo,
      imagen: row.Imagen,
    }));
    res.json(zapatillas);
  });
};

exports.obtenerDetallesZapatilla = (req, res) => {
  const zapatillaId = req.query.id;
  if (!zapatillaId) {
    return res
      .status(400)
      .json({ error: "No se proporcionó el ID de la zapatilla" });
  }

  const sql = `
      SELECT z.Imagen, z.Modelo, m.Marca AS Marca, zt.Precio_Venta, t.Talla, t.ID AS Talla_ID
      FROM zapatilla z
      JOIN marca m ON z.ID_Marca = m.ID
      JOIN zapatilla_talla zt ON z.ID = zt.ID_Zapatilla
      JOIN talla t ON t.ID = zt.ID_Talla
      WHERE z.ID = ?
  `;
  bd.query(sql, [zapatillaId], (err, results) => {
    if (err) {
      console.error("Error al consultar la base de datos:", err);
      return res
        .status(500)
        .json({ error: "Error al obtener los detalles del producto" });
    }
    if (results.length === 0) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }
    const detalles = {
      imagen: results[0].Imagen,
      modelo: results[0].Modelo,
      marca: results[0].Marca,
      tallas: results.map((row) => ({
        id: row.Talla_ID,
        talla: row.Talla,
        precio: row.Precio_Venta, // Asegúrate de capturar el precio aquí
      })),
    };
    res.json(detalles);
  });
};

exports.llenarTablaUsuarios = (req, res) => {
  const sql = `SELECT ID, Nombre, Apellido, Fecha_Registro, Direccion, Telefono 
               FROM usuario 
               WHERE Rol != 'admin'`;
  bd.query(sql, (err, results) => {
    if (err) {
      console.error("Error al consultar la base de datos:", err);
      return res
        .status(500)
        .json({ error: "Error al consultar la base de datos" });
    }
    res.json(results);
  });
};

exports.eliminarUsuario = (req, res) => {
  const userId = req.params.id;
  const sql = "DELETE FROM usuario WHERE ID = ?";
  bd.query(sql, [userId], (err, result) => {
    if (err) {
      console.error("Error al eliminar el usuario:", err);
      return res.status(500).json({ error: "Error al eliminar el usuario" });
    }
    res.status(200).json({ success: true, message: "Usuario eliminado" });
  });
};

exports.guardarCarrito = (req, res) => {
  const { productos } = req.body;
  const userId = req.userId;

  if (!productos || productos.length === 0) {
    return res.status(400).json({ error: "No hay productos en el carrito" });
  }

  bd.query("START TRANSACTION", (err) => {
    if (err) {
      return res.status(500).json({ error: "Error al iniciar la transacción" });
    }

    const inserciones = [];
    let productosProcesados = 0;

    productos.forEach((p) => {
      console.log("Procesando producto:", p);

      obtenerIDZapatillaTalla(p.nombre, p.talla, (err, idZapatillaTalla) => {
        if (err) {
          bd.query("ROLLBACK", () => {
            console.error("Error al procesar el carrito:", err);
            res.status(500).json({ error: "Error al guardar el carrito" });
          });
          return;
        }

        inserciones.push([userId, idZapatillaTalla, p.cantidad, p.subtotal]);
        productosProcesados++;

        if (productosProcesados === productos.length) {
          const sql = `
      INSERT INTO carrito_temporal (ID_Usuario, ID_Zapatilla_Talla, Cantidad, Sub_Total)
      VALUES ?
    `;
          bd.query(sql, [inserciones], (err) => {
            if (err) {
              bd.query("ROLLBACK", () => {
                console.error(
                  "Error al insertar datos en Carrito_Temporal:",
                  err
                );
                res.status(500).json({ error: "Error al guardar el carrito" });
              });
            } else {
              // Confirmar la transacción
              bd.query("COMMIT", () => {
                res
                  .status(200)
                  .json({
                    success: true,
                    message: "Carrito guardado exitosamente",
                  });
              });
            }
          });
        }
      });
    });
  });
};

exports.limpiarCarritoTemporal = (req, res) => {
  const userId = req.userId;

  if (!userId) {
    return res.status(400).json({ error: "ID de usuario no encontrado" });
  }

  const sql = "DELETE FROM carrito_temporal WHERE ID_Usuario = ?";

  bd.query(sql, [userId], (err) => {
    if (err) {
      console.error("Error al limpiar el carrito temporal:", err);
      return res.status(500).json({ error: "Error al limpiar el carrito" });
    }
    res
      .status(200)
      .json({
        success: true,
        message: "Carrito temporal limpiado exitosamente",
      });
  });
};

exports.clearCarritoTemporal = (req, res) => {
  const userId = req.userId;

  if (!userId) {
    return res.status(401).json({ error: "Usuario no autenticado" });
  }

  const sql = "DELETE FROM carrito_temporal WHERE ID_Usuario = ?";
  bd.query(sql, [userId], (err) => {
    if (err) {
      console.error("Error al borrar Carrito_Temporal:", err);
      return res
        .status(500)
        .json({ error: "Error al borrar carrito temporal" });
    }
    res
      .status(200)
      .json({
        success: true,
        message: "Carrito temporal borrado exitosamente",
      });
  });
};

exports.guardarDetallesCompra = (req, res) => {
  const {
    direccionEntrega,
    numeroReceptor,
    receptor,
    numeroTarjeta,
    nombreTitular,
    fechaVencimiento,
  } = req.body;
  const userId = req.userId;

  if (
    !direccionEntrega ||
    !numeroReceptor ||
    !receptor ||
    !numeroTarjeta ||
    !nombreTitular ||
    !fechaVencimiento
  ) {
    return res.status(400).json({ error: "Todos los campos son requeridos" });
  }

  bd.query("START TRANSACTION", (err) => {
    if (err) {
      return res.status(500).json({ error: "Error al iniciar la transacción" });
    }

    const sqlInsertTarjeta =
      "INSERT INTO tarjeta (Numero_Tarjeta, Nombre_Titular, Fecha_Vencimiento) VALUES (?, ?, ?)";
    bd.query(
      sqlInsertTarjeta,
      [numeroTarjeta, nombreTitular, fechaVencimiento],
      (err, resultsTarjeta) => {
        if (err) {
          bd.query("ROLLBACK", () => {
            console.error("Error al insertar en la tabla Tarjeta:", err);
            return res
              .status(500)
              .json({ error: "Error al guardar la tarjeta" });
          });
          return;
        }

        const idTarjeta = resultsTarjeta.insertId;

        const sqlInsertReceptor =
          "INSERT INTO receptor (Nombre, Telefono, Direccion, ID_Usuario) VALUES (?, ?, ?, ?)";
        bd.query(
          sqlInsertReceptor,
          [receptor, numeroReceptor, direccionEntrega, userId],
          (err, resultsReceptor) => {
            if (err) {
              bd.query("ROLLBACK", () => {
                console.error("Error al insertar en la tabla Receptor:", err);
                return res
                  .status(500)
                  .json({ error: "Error al guardar el receptor" });
              });
              return;
            }

            const idReceptor = resultsReceptor.insertId;

            const fecha = new Date().toISOString().split("T")[0];
            const hora = new Date().toLocaleTimeString("en-US", {
              hour12: false,
            });

            const sqlSelectCarritoTemporal =
              "SELECT ID_Zapatilla_Talla, Cantidad, Sub_Total FROM carrito_temporal WHERE ID_Usuario = ?";
            bd.query(
              sqlSelectCarritoTemporal,
              [userId],
              (err, resultadosCarritoTemporal) => {
                if (err) {
                  bd.query("ROLLBACK", () => {
                    console.error(
                      "Error al seleccionar datos de Carrito_Temporal:",
                      err
                    );
                    return res
                      .status(500)
                      .json({
                        error: "Error al transferir datos del carrito temporal",
                      });
                  });
                  return;
                }

                const totalCompra = resultadosCarritoTemporal.reduce(
                  (acc, p) => acc + parseFloat(p.Sub_Total),
                  0
                );

                const sqlInsertVenta =
                  "INSERT INTO venta (Fecha, Hora, Total, ID_Usuario, ID_Tarjeta, ID_Receptor) VALUES (?, ?, ?, ?, ?, ?)";
                bd.query(
                  sqlInsertVenta,
                  [fecha, hora, totalCompra, userId, idTarjeta, idReceptor],
                  (err, resultsVenta) => {
                    if (err) {
                      bd.query("ROLLBACK", () => {
                        console.error(
                          "Error al insertar en la tabla Venta:",
                          err
                        );
                        return res
                          .status(500)
                          .json({ error: "Error al guardar la venta" });
                      });
                      return;
                    }

                    const idVenta = resultsVenta.insertId;
                    const insercionesPreVenta = resultadosCarritoTemporal.map(
                      (p) => [
                        idVenta,
                        p.ID_Zapatilla_Talla,
                        p.Cantidad,
                        p.Sub_Total,
                      ]
                    );

                    const sqlInsertPreVenta =
                      "INSERT INTO pre_venta (ID_Venta, ID_Zapatilla_Talla, Cantidad, Sub_Total) VALUES ?";
                    bd.query(
                      sqlInsertPreVenta,
                      [insercionesPreVenta],
                      (err) => {
                        if (err) {
                          bd.query("ROLLBACK", () => {
                            console.error(
                              "Error al insertar datos en Pre_Venta:",
                              err
                            );
                            return res
                              .status(500)
                              .json({
                                error:
                                  "Error al transferir datos del carrito temporal",
                              });
                          });
                          return;
                        }

                        // Aquí agregamos la lógica para reducir el stock
                        const stockUpdates = resultadosCarritoTemporal.map(
                          (item) => {
                            return new Promise((resolve, reject) => {
                              const sqlUpdateStock =
                                "UPDATE zapatilla_talla SET Cantidad_Stock = Cantidad_Stock - ? WHERE ID = ?";
                              bd.query(
                                sqlUpdateStock,
                                [item.Cantidad, item.ID_Zapatilla_Talla],
                                (err) => {
                                  if (err) {
                                    return reject(err);
                                  }
                                  resolve();
                                }
                              );
                            });
                          }
                        );

                        Promise.all(stockUpdates)
                          .then(() => {
                            const sqlDeleteCarritoTemporal =
                              "DELETE FROM carrito_temporal WHERE ID_Usuario = ?";
                            bd.query(
                              sqlDeleteCarritoTemporal,
                              [userId],
                              (err) => {
                                if (err) {
                                  bd.query("ROLLBACK", () => {
                                    console.error(
                                      "Error al limpiar Carrito_Temporal:",
                                      err
                                    );
                                    return res
                                      .status(500)
                                      .json({
                                        error:
                                          "Error al limpiar el carrito temporal",
                                      });
                                  });
                                  return;
                                }

                                bd.query("COMMIT", () => {
                                  res.status(200).json({
                                    success: true,
                                    message:
                                      "Detalles de compra guardados exitosamente",
                                    idTarjeta,
                                    idReceptor,
                                    idVenta,
                                    totalCompra,
                                  });
                                });
                              }
                            );
                          })
                          .catch((err) => {
                            bd.query("ROLLBACK", () => {
                              console.error("Error al actualizar stock:", err);
                              return res
                                .status(500)
                                .json({
                                  error:
                                    "Error al reducir el stock de zapatillas",
                                });
                            });
                          });
                      }
                    );
                  }
                );
              }
            );
          }
        );
      }
    );
  });
};

exports.obtenerVentas = (req, res) => {
  const sql = `
  SELECT v.ID, DATE_FORMAT(v.Fecha, '%Y-%m-%d') AS Fecha, v.Hora, u.Nombre AS Cliente, 
         CONCAT('**** **** **** ', RIGHT(t.Numero_Tarjeta, 4)) AS Numero_Tarjeta, v.Total
  FROM venta v
  JOIN usuario u ON v.ID_Usuario = u.ID
  JOIN tarjeta t ON v.ID_Tarjeta = t.ID
  `;

  bd.query(sql, (err, results) => {
    if (err) {
      console.error("Error al obtener ventas:", err);
      return res
        .status(500)
        .json({ error: "Error al obtener datos de ventas" });
    }
    res.json(results);
  });
};

exports.verificarProducto = (req, res) => {
  const productoId = req.params.productoId;

  // Consultar si el producto existe por ID de Zapatilla_Talla
  const sql = `
   SELECT 
    z.ID, 
    z.Modelo, 
    zt.Precio_Venta, 
    zt.Cantidad_Stock, 
    m.Marca, 
    t.Talla, 
    z.Imagen
FROM 
    zapatilla z
JOIN 
    zapatilla_talla zt ON z.ID = zt.ID_Zapatilla
JOIN 
    marca m ON z.ID_Marca = m.ID
JOIN 
    talla t ON zt.ID_Talla = t.ID
WHERE 
    zt.ID = ?
LIMIT 1;
  `;

  bd.query(sql, [productoId], (err, results) => {
    if (err) {
      console.error("Error al verificar producto:", err);
      return res.status(500).json({ error: "Error en el servidor" });
    }

    if (results.length > 0) {
      // Si el producto existe, devolver los detalles
      const producto = results[0];
      res.json({
        success: true,
        producto: {
          id: producto.ID,
          nombre: producto.Modelo,
          marca: producto.Marca,
          precio: producto.Precio_Venta,
          cantidad: producto.Cantidad_Stock,
          talla: producto.Talla, // Añadir la talla
          imagen: producto.Imagen,
        },
      });
    } else {
      // Si no se encuentra, devolver un mensaje de error
      res.json({ success: false, message: "Producto no encontrado" });
    }
  });
};

exports.guardarProducto = (req, res) => {
  const {
    nombreProducto,
    marcaProducto,
    tallaProducto,
    cantidadProducto,
    precioProducto,
  } = req.body;
  const imagen = req.file
    ? `/img/zapatillas/${marcaProducto}/${req.file.filename}`
    : null; // URL de la imagen

  // Obtener el ID de la marca
  const sqlMarca = "SELECT ID FROM marca WHERE Marca = ?";
  bd.query(sqlMarca, [marcaProducto], (err, resultsMarca) => {
    if (err) {
      console.error("Error al obtener ID de la marca:", err);
      return res.status(500).json({ error: "Error al obtener ID de la marca" });
    }

    if (resultsMarca.length === 0) {
      return res
        .status(400)
        .json({ error: `No se encontró la marca ${marcaProducto}` });
    }

    const idMarca = resultsMarca[0].ID; // ID de la marca obtenida

    // Insertar o verificar si el producto ya existe en la tabla Zapatilla
    const sqlZapatilla =
      "SELECT ID FROM zapatilla WHERE Modelo = ? AND ID_Marca = ?";
    bd.query(
      sqlZapatilla,
      [nombreProducto, idMarca],
      (err, resultsZapatilla) => {
        if (err) {
          console.error("Error al verificar la zapatilla:", err);
          return res
            .status(500)
            .json({ error: "Error al verificar la zapatilla" });
        }

        let idZapatilla;
        if (resultsZapatilla.length === 0) {
          // Insertar nueva zapatilla si no existe
          const sqlInsertZapatilla =
            "INSERT INTO zapatilla (Modelo, Imagen, ID_Marca) VALUES (?, ?, ?)";
          bd.query(
            sqlInsertZapatilla,
            [nombreProducto, imagen, idMarca],
            (err, result) => {
              if (err) {
                console.error("Error al guardar la zapatilla:", err);
                return res
                  .status(500)
                  .json({ error: "Error al guardar la zapatilla" });
              }

              idZapatilla = result.insertId; // ID de la nueva zapatilla insertada
              insertarOActualizarTalla(idZapatilla);
            }
          );
        } else {
          // Si la zapatilla ya existe, obtener su ID
          idZapatilla = resultsZapatilla[0].ID;
          insertarOActualizarTalla(idZapatilla);
        }

        function insertarOActualizarTalla(idZapatilla) {
          // Verificar si la talla existe, si no, agregarla
          const sqlTalla = "SELECT ID FROM talla WHERE Talla = ?";
          bd.query(sqlTalla, [tallaProducto], (err, resultsTalla) => {
            if (err) {
              console.error("Error al verificar la talla:", err);
              return res
                .status(500)
                .json({ error: "Error al verificar la talla" });
            }

            let idTalla;
            if (resultsTalla.length === 0) {
              // Si la talla no existe, agregarla
              const sqlInsertTalla = "INSERT INTO talla (Talla) VALUES (?)";
              bd.query(sqlInsertTalla, [tallaProducto], (err, resultTalla) => {
                if (err) {
                  console.error("Error al agregar la talla:", err);
                  return res
                    .status(500)
                    .json({ error: "Error al agregar la talla" });
                }

                idTalla = resultTalla.insertId; // ID de la nueva talla
                actualizarOInsertarZapatillaTalla(idZapatilla, idTalla);
              });
            } else {
              // Si la talla ya existe, usar su ID
              idTalla = resultsTalla[0].ID;
              actualizarOInsertarZapatillaTalla(idZapatilla, idTalla);
            }
          });
        }

        function actualizarOInsertarZapatillaTalla(idZapatilla, idTalla) {
          // Verificar si ya existe la combinación de zapatilla y talla en Zapatilla_Talla
          const sqlVerificar =
            "SELECT ID FROM zapatilla_talla WHERE ID_Zapatilla = ? AND ID_Talla = ?";
          bd.query(sqlVerificar, [idZapatilla, idTalla], (err, resultsZT) => {
            if (err) {
              console.error(
                "Error al verificar la combinación zapatilla-talla:",
                err
              );
              return res
                .status(500)
                .json({
                  error: "Error al verificar la combinación zapatilla-talla",
                });
            }

            if (resultsZT.length > 0) {
              // Si existe, actualizar cantidad y precio
              const sqlActualizarZT =
                "UPDATE zapatilla_talla SET Cantidad_Stock = ?, Precio_Venta = ? WHERE ID_Zapatilla = ? AND ID_Talla = ?";
              bd.query(
                sqlActualizarZT,
                [cantidadProducto, precioProducto, idZapatilla, idTalla],
                (err) => {
                  if (err) {
                    console.error("Error al actualizar zapatilla-talla:", err);
                    return res
                      .status(500)
                      .json({ error: "Error al actualizar zapatilla-talla" });
                  }

                  res
                    .status(200)
                    .json({ message: "Producto actualizado exitosamente" });
                }
              );
            } else {
              // Si no existe, insertar en Zapatilla_Talla
              const sqlInsertZT =
                "INSERT INTO zapatilla_talla (Cantidad_Stock, Precio_Venta, ID_Zapatilla, ID_Talla) VALUES (?, ?, ?, ?)";
              bd.query(
                sqlInsertZT,
                [cantidadProducto, precioProducto, idZapatilla, idTalla],
                (err) => {
                  if (err) {
                    console.error(
                      "Error al guardar la talla de la zapatilla:",
                      err
                    );
                    return res
                      .status(500)
                      .json({
                        error: "Error al guardar la talla de la zapatilla",
                      });
                  }

                  res
                    .status(201)
                    .json({ message: "Producto guardado exitosamente" });
                }
              );
            }
          });
        }
      }
    );
  });
};
