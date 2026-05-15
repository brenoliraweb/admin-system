import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";

import { connection } from "./config/sequelize.js";
import { errorHandler } from "./error/errorHandler.js";

import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

import "./models/User.js";

dotenv.config();

const app = express();

app.use(cors({
    origin: "*",
    methods: [ "GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS" ]
}));

app.use(express.json());
app.use(helmet());

connection.sync()
    .then(() => {
        console.log('Banco conectado.');
    })
    .catch((error) => {
        console.log(error);
    });

app.use('/auth', authRoutes);
app.use('/admin', adminRoutes);

app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        statusCode: 200,
        message: 'Servidor ativo.'
    });
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        statusCode: 404,
        message: 'Rota não encontrada ou não existe.'
    });
});

app.use(errorHandler);

export default app;