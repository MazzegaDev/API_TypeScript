import express from "express";
import cors from "cors";
import categoriaRouter from "./routes/categoriaRouter";

// import swaggerUi from "swagger-ui-express";
//import swaggerFile from "./swagger-output.json"; // Import JSON gerado


//const outputJson = require("../swaggerOutput.json");
const PORT =  3000;
const server = express();

server.use(express.json());
server.use(cors());
server.use("/categoria", categoriaRouter);

//app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerFile));

server.listen(PORT, () => {
    console.log(`http://localhost:3000`);
})

