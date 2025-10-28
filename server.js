const express = require('express');
const cors = require('cors')
const path = require('path');
const app = express();
const routes = require('./rutas/routes'); 


const puerto = 3000;

app.use(cors())

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));


app.use('/', routes);


app.listen(puerto, () => {
  console.log(`Servidor en el puerto ${puerto}`);
});