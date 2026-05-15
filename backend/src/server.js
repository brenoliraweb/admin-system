import app from "./app.js";

app.listen(process.env.PORT, () => {
    console.log(`-- Servidor ativo...\n-- http://localhost:${process.env.PORT}`);
});