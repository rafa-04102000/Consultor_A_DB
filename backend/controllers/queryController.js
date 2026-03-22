import pool from "../config/database.js";

const executeQueries = async (req, res) => {
    // Extraemos el arreglo de consultas del cuerpo de la petición
    const { consultas } = req.body;

    // Validación básica: asegurarnos de que sí mandaron un arreglo
    if (!consultas || !Array.isArray(consultas)) {
        return res.status(400).json({ error: "Debes enviar un arreglo llamado 'consultas'." });
    }

    const resultados = [];

    try {
        // Usamos un for...of en lugar de un .map() o .forEach() 
        // Esto es crucial para respetar el await y ejecutar una consulta a la vez en orden
        for (const query of consultas) {
            
            // pool.query devuelve un arreglo donde el primer elemento son las filas (rows)
            const [rows] = await pool.query(query);
            
            // Guardamos el resultado emparejado con su consulta original
            resultados.push({
                consulta: query,
                datos: rows
            });
        }

        // Si todo sale bien, devolvemos el arreglo de resultados al frontend
        res.status(200).json({
            mensaje: "Consultas ejecutadas con éxito",
            resultados: resultados
        });

    } catch (error) {
        console.error("Error ejecutando las consultas:", error);
        
        // Si una consulta falla, capturamos el error y le avisamos al frontend
        res.status(500).json({
            error: "Ocurrió un error al ejecutar la consulta",
            detalle: error.message
        });
    }
};

export { executeQueries };