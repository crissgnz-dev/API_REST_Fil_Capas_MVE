import express from "express";
import cors from "cors";
import usersRoutes from "./src/routes/users.routes.js";
import productsRoutes from "./src/routes/products.routes.js";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(usersRoutes, productsRoutes);

app.get("/", (req, res) => {
  res.send("API_REST_Ful_MySQL");
});

app.listen(PORT, () => {
  console.log(`Server corriendo en http://localhost:${PORT}`);
});

app.use((req, res) => {
  res.status(404).send("Pagina no existe");
});
