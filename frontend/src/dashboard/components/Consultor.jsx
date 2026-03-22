import { useState } from 'react';
// Imports de CodeMirror
import CodeMirror from '@uiw/react-codemirror';
import { sql } from '@codemirror/lang-sql';
// Import de Axios
import axios from 'axios';
import { sileo, Toaster } from "sileo";
// IMPORTAMOS EL NUEVO COMPONENTE DE TABLA
import TablaDinamica from './TablaDinamica';
const Consultor = () => {
    // 1. ESTADO: Guardamos el código que el usuario escribe
    const [codigo, setCodigo] = useState('-- Escribe tus consultas SQL (SELECT, CALL, DESCRIBE) aquí\nSHOW DATABASES;\n');

    // NUEVO ESTADO: Guardamos los resultados que devuelve el backend
    const [resultadosBackend, setResultadosBackend] = useState([]);

    // 2. FUNCIÓN: Captura los cambios en el editor
    const manejarCambio = (value) => {
        setCodigo(value);
    };

    // NUEVO ESTADO PARA EL LOADER
    const [cargando, setCargando] = useState(false);

    // 3. FUNCIÓN: Ejecuta la lógica al presionar el botón
    const manejarEjecucion = async () => {
        // --- A. VALIDACIÓN EN EL FRONTEND ---
        const codigoMayus = codigo.toUpperCase();
        const palabrasProhibidas = ['INSERT', 'UPDATE', 'DELETE', 'DROP', 'ALTER', 'CREATE', 'TRUNCATE', 'RENAME'];

        let tieneInfraccion = false;
        let palabraInfraccion = '';

        for (const palabra of palabrasProhibidas) {
            const regex = new RegExp(`\\b${palabra}\\b`);
            if (regex.test(codigoMayus)) {
                tieneInfraccion = true;
                palabraInfraccion = palabra;
                break;
            }
        }

        if (tieneInfraccion) {
            sileo.warning({
                title: "Advertencia",
                description: "No puedes ejecutar comandos " + palabraInfraccion + " en este consultor. Solo se permiten SELECT, CALL y DESCRIBE.",
                fill: "black",
                styles: {
                    title: "text-yellow-400",
                    description: "text-yellow-300/80",
                },
                duration: 5500,
            });
            return;
        }

        // --- B. EJECUCIÓN DE LA API CON AXIOS ---

        // 1. Picamos el texto por los punto y coma
        // 2. Limpiamos los saltos de línea (\n) y espacios con trim()
        // 3. Filtramos los vacíos (por si el usuario deja un ; al final)
        const arrayDeConsultas = codigo
            .split(';')
            .map(consulta => consulta.trim())
            .filter(consulta => consulta.length > 0);

        // Si le dio a ejecutar sin escribir nada, no hacemos la petición
        if (arrayDeConsultas.length === 0) return;

        const payload = {
            // Mandamos el arreglo ya dividido
            consultas: arrayDeConsultas
        };

        // 1. ACTIVAMOS EL LOADER y limpiamos resultados anteriores
        setCargando(true);
        setResultadosBackend([]);

        try {
            // console.log("📤 Enviando petición a la API...");
            // const urlApi = 'http://localhost:3000/querys/execute';
            const urlApi = '/api/querys/execute';

            const respuesta = await axios.post(urlApi, payload, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            // --- C. MANEJO DE RESPUESTA EXITOSA ---
            console.log("✅ Respuesta del Backend (Axios):", respuesta);
            console.log("📊 Datos recibidos:", respuesta.data);

            sileo.success({
                title: "Éxito",
                description: "Consulta ejecutada correctamente. Revisa los resultados abajo.",
                fill: "black",
                styles: {
                    title: "text-green-400",
                    description: "text-green-300/80",
                },
                duration: 5000,
            });

            // GUARDAMOS LOS RESULTADOS PARA PINTARLOS EN LA TABLA
            setResultadosBackend(respuesta.data.resultados);

        } catch (error) {
            console.error("❌ Error al llamar a la API:", error);

            if (error.response) {
                console.error("Detalle del error del backend:", error.response.data.detalle);
                sileo.error({
                    title: "Error",
                    description: `${error.response.data.detalle || 'Ocurrió un error en la base de datos.'}`,
                    fill: "black",
                    styles: {
                        title: "text-red-400",
                        description: "text-red-300/80",
                    },
                    duration: 5000,
                });
            }
        } finally {
            // 2. APAGAMOS EL LOADER SIEMPRE (pase lo que pase)
            setCargando(false);
        }
    };

    // FUNCIÓN RENDERIZADORA: Define cómo pintar los datos según si es SELECT o CALL
    const renderizarDatos = (datos) => {
        if (!datos || datos.length === 0) return null;

        // Si es un arreglo de arreglos (como los Stored Procedures)
        if (Array.isArray(datos[0])) {
            return datos.map((resultSet, index) => {
                // Solo renderizamos si es un arreglo de filas reales (ignoramos el objeto de metadata)
                if (Array.isArray(resultSet) && resultSet.length > 0) {
                    return <TablaDinamica key={index} data={resultSet} titulo={`Set de Resultados ${index + 1}`} />;
                }
                return null;
            });
        }

        // Si es un SELECT normal (Arreglo plano de objetos)
        return <TablaDinamica data={datos} />;
    };

    return (
        <div className="flex flex-col gap-6">
            <Toaster position="top-center" />

            {/* Título y Descripción con paleta profesional */}
            <div className="border-b border-neutral-800 pb-4">
                <h2 className="text-3xl font-extrabold text-white tracking-tighter">
                    Consola de Consultas
                </h2>
                <p className="text-neutral-400 mt-2 text-sm md:text-base max-w-3xl">
                    Escribe tus sentencias SQL y obtén resultados en tiempo real.
                    <span className="text-neutral-200 font-medium"> Solo se permiten comandos de lectura (SELECT, CALL, DESCRIBE).</span>
                </p>
            </div>

            {/* Contenedor tipo "Tarjeta" para el Editor SQL y el Botón */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl p-4 md:p-6 flex flex-col gap-5">

                {/* 1. Editor CodeMirror */}
                <div className="border border-neutral-700 rounded-lg overflow-hidden shadow-inner bg-neutral-950">
                    <CodeMirror
                        value={codigo}
                        height="300px"
                        extensions={[sql()]}
                        theme="dark"
                        onChange={manejarCambio}
                        className="text-sm md:text-base font-mono"
                        basicSetup={{
                            lineNumbers: true,
                            foldGutter: true,
                            highlightActiveLine: true,
                        }}
                    />
                </div>

                {/* 2. Barra de herramientas (Botón Ejecutar) */}
                <div className="flex justify-end">
                    <button
                        onClick={manejarEjecucion}
                        className="cursor-pointer px-8 py-3 bg-white text-black hover:bg-neutral-200 font-bold rounded-xl transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:ring-offset-2 focus:ring-offset-neutral-900"
                    >
                        Ejecutar Consulta
                    </button>
                </div>

            </div>

            {/* PANEL DE RESULTADOS DINÁMICO */}
            {/* PANEL DE RESULTADOS DINÁMICO */}

            {/* --- ANIMACIÓN DE CARGA (LOADER) --- */}
            {cargando && (
                <div className="mt-12 flex flex-col items-center justify-center gap-4">
                    {/* Contenedor de los puntos animados */}
                    <div className="flex space-x-2">
                        <div className="w-3 h-3 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                        <div className="w-3 h-3 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></div>
                        <div className="w-3 h-3 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
                    </div>
                    {/* Texto con un leve pulso */}
                    <p className="text-neutral-500 font-medium text-sm animate-pulse">
                        Ejecutando consultas en la base de datos...
                    </p>
                </div>
            )}

            {/* --- RESULTADOS (Solo se muestran si no está cargando y hay datos) --- */}
            {!cargando && resultadosBackend.length > 0 && (
                <div className="mt-4 border-t border-dashed border-neutral-800 pt-8 flex flex-col gap-8">
                    <h3 className="text-xl font-bold text-white mb-2">Resultados de Ejecución</h3>

                    {resultadosBackend.map((item, index) => (
                        <div key={index} className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 md:p-6 shadow-lg">
                            {/* Mostramos la consulta original arriba de su tabla */}
                            <div className="bg-black border border-neutral-700 rounded px-4 py-2 mb-4 font-mono text-xs md:text-sm text-neutral-400 overflow-x-auto">
                                <span className="text-blue-400 font-bold">SQL {'>'}</span> {item.consulta}
                            </div>

                            {/* Renderizamos la tabla (o tablas si es un SP) */}
                            {renderizarDatos(item.datos)}
                        </div>
                    ))}
                </div>
            )}

        </div>
    );
};

export default Consultor;