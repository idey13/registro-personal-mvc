const db = require("../config/db");

module.exports = {
    async listar() {
        const sql = `
            SELECT codigo, nombre, edad, ciudad, telefono,
                   sexo, email,
                   DATE_FORMAT(fechanac, '%Y-%m-%d') AS fechanac,
                   salario, profesion
            FROM personal
            ORDER BY codigo DESC
        `;

        const [filas] = await db.execute(sql);
        return filas;
    }
};