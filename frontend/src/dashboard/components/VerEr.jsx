import React, { forwardRef } from 'react';
import Dialog from '@mui/material/Dialog';
import Slide from '@mui/material/Slide';
import { FiX, FiDownload } from 'react-icons/fi';
import ER from "/ER.png";

// Animación del Modal
const Transition = forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const VerEr = ({ isOpen, handleClose }) => {
    return (
        <Dialog
            fullScreen
            open={isOpen}
            onClose={handleClose}
            slots={{
                transition: Transition,
            }}
            PaperProps={{
                style: {
                    backgroundColor: '#0a0a0a', // bg-neutral-950
                    color: '#e5e5e5' // text-neutral-200
                }
            }}
        >
            {/* --- HEADER DEL MODAL --- */}
            <div className="flex items-center justify-between px-6 py-4 bg-black border-b border-neutral-800 sticky top-0 z-10 shadow-md">
                <h2 className="text-xl font-bold text-white tracking-tight">
                    Diagrama Entidad-Relación
                </h2>
                <button 
                    onClick={handleClose}
                    className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors focus:outline-none"
                    aria-label="Cerrar modal"
                >
                    <FiX className="text-2xl" />
                </button>
            </div>

            {/* --- CONTENIDO DEL MODAL --- */}
            {/* flex-grow para usar todo el espacio y items-center para centrar el botón abajo */}
            <div className="flex flex-col flex-grow bg-[#171717]">
                
                {/* Texto descriptivo */}
                <div className="text-center pt-8 pb-4">
                    <h1 className="text-3xl font-extrabold text-white mb-2">Estructura de la Base de Datos</h1>
                    <p className="text-neutral-400">Visualiza las tablas, campos y relaciones del esquema actual.</p>
                </div>

                {/* --- CONTENEDOR DE LA IMAGEN AMPLIADO --- */}
                {/* 1. bg-black para contraste puro si la imagen es blanca */}
                {/* 2. p-2 para el borde estético, pero sin padding MD */}
                {/* 3. w-full h-full y flex-grow para maximizar espacio */}
                <div className="w-full flex-grow bg-black border border-neutral-700 shadow-2xl p-2 flex items-center justify-center overflow-auto">
                    <img 
                        src={ER} 
                        alt="Diagrama ER de la Base de Datos" 
                        // --- CAMBIOS PARA TAMAÑO GRANDE ---
                        // Eliminamos max-w-full y max-h-[60vh]
                        // Usamos max-h-[85vh] para que use casi todo el alto de pantalla
                        // object-contain mantiene la proporción sin recortar
                        className="block h-auto w-auto max-w-full max-h-[85vh] object-contain rounded-sm"
                    />
                </div>

                {/* --- SECCIÓN DEL BOTÓN (CENTRADOR ABAJO) --- */}
                <div className="w-full flex justify-center py-6 bg-black/50 border-t border-neutral-800 mt-auto">
                    <a 
                        href={ER} 
                        download="Diagrama_ER_ConsultorSQL.png"
                        className="flex items-center gap-2.5 px-10 py-4 bg-white text-black hover:bg-neutral-200 font-bold rounded-xl transition-all shadow-lg focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:ring-offset-2 focus:ring-offset-black"
                    >
                        <FiDownload className="text-xl" />
                        Descargar Diagrama
                    </a>
                </div>

            </div>
        </Dialog>
    );
};

export default VerEr;