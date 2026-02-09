import express from "express";

import {
  //homeHandler,
  categoryHandler,
  productHandler,
  addProductHandler,
  cartHandler,
} from "./handlers.js";

import listaDeCategorias from "./categories.json" with { type: "json" };
//import listaDeCategorias from "./categories.json" assert { type: "json" };

const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.use(express.static("assets"));

//Handlers
function homeHandler(req, res) {
  //Enviamos lista de Categorias
  res.render("index", { categories: listaDeCategorias });
}

//Router
app.get("/", homeHandler);
app.get("/categories/:id", categoryHandler);
app.get("/products/:id", productHandler);
app.post("/cart/add/:id", addProductHandler);
app.get("/cart", cartHandler);

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
