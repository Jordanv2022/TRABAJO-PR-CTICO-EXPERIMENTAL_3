const express = require("express");

const cors = require("cors");

const app = express();

const usuariosRoutes = require("./routes/usuarios");


app.use(cors());

app.use(express.json());


app.get("/", (req, res) => {

    res.json({

        mensaje: "API funcionando"

    });

});


app.use("/usuarios", usuariosRoutes);


const PUERTO = 3000;


app.listen(PUERTO, () => {

    console.log(`Servidor ejecutándose en http://localhost:${PUERTO}`);

});