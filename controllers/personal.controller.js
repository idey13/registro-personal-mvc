
const Personal = require("../models/personal.model");

// Mostrar la lista de personas
exports.mostrarPersonas = async (req, res) => {
    try {
        const personas = await Personal.listar();

        res.render("index", {
            personas,
            error: null
        });

    } catch (err) {
        console.error("Error al consultar personas:", err);

        res.status(500).render("index", {
            personas: [],
            error: "No se pudieron cargar los registros."
        });
    }
};
