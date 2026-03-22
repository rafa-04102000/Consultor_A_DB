const TablaDinamica = ({ data, titulo }) => {
    // Si no hay datos, mostramos un mensaje sutil
    if (!data || data.length === 0) {
        return <p className="text-neutral-500 italic text-sm">No se encontraron resultados.</p>;
    }

    // Extraemos las llaves del primer objeto para usarlas como los encabezados de las columnas
    const columnas = Object.keys(data[0]);

    return (
        <div className="mb-6">
            {/* Si el resultado tiene un título (útil para múltiples tablas en un SP), lo mostramos */}
            {titulo && <h4 className="text-neutral-300 font-semibold mb-3 text-sm">{titulo}</h4>}
            
            <div className="overflow-x-auto rounded-lg border border-neutral-700 shadow-sm">
                <table className="w-full text-sm text-left text-neutral-300">
                    <thead className="text-xs uppercase bg-neutral-800 text-neutral-400">
                        <tr>
                            {columnas.map((columna, index) => (
                                <th key={index} scope="col" className="px-6 py-3 whitespace-nowrap">
                                    {columna}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((fila, rowIndex) => (
                            <tr key={rowIndex} className="border-b border-neutral-800 bg-neutral-900/50 hover:bg-neutral-800 transition-colors">
                                {columnas.map((columna, colIndex) => (
                                    <td key={colIndex} className="px-6 py-4 whitespace-nowrap">
                                        {/* Convertimos booleanos u objetos a string para evitar errores de React */}
                                        {typeof fila[columna] === 'object' && fila[columna] !== null 
                                            ? JSON.stringify(fila[columna]) 
                                            : String(fila[columna])}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TablaDinamica;