import { useState } from 'react';
import gato from "/Gato.jpeg";
// Usamos iconos de React Icons (FaProjectDiagram para el botón y FiMenu/FiX para el menú móvil)
import { FaProjectDiagram } from 'react-icons/fa';
import { FiMenu, FiX } from 'react-icons/fi';
import VerEr from '../components/VerEr';

const Header = () => {
    // Estado para controlar si el menú móvil está abierto o cerrado
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isOpen, setIsOPen] = useState(false);

    const handleOpen = () => {
        setIsOPen(true);
    }
    const handleClose = () => {
        setIsOPen(false);
    }

    return (
        // Contenedor principal del Header:
        // - Usamos negro puro (bg-black) para la máxima sobriedad.
        // - sticky top-0 z-50 asegura que el header se quede fijo arriba.
        // - border-b border-neutral-800 crea una separación muy sutil.
        <>
        <VerEr
        isOpen = {isOpen}
        handleClose = {handleClose}
        />
            <header className="bg-black text-white sticky top-0 z-50 shadow-md border-b border-neutral-800">
                {/* Contenedor con ancho máximo (max-w-7xl) centrado (mx-auto) */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">

                        {/* --- LADO IZQUIERDO: Logo y Título --- */}
                        <div className="flex items-center gap-3">
                            {/* Imagen del gato (Logo) con un borde gris sutil */}
                            <img
                                src={gato}
                                alt="Logo Consultor SQL"
                                className="h-10 w-10 rounded-full object-cover border border-neutral-700 shadow-sm"
                            />
                            {/* Título de la App: Todo en blanco para sobriedad total */}
                            <h1 className="text-2xl font-extrabold tracking-tighter text-white">
                                Consultor <span className="text-neutral-300 font-medium">SQL</span>
                            </h1>
                        </div>

                        {/* --- LADO DERECHO: Navegación de Escritorio --- */}
                        {/* hidden md:flex oculta esto en móvil y lo muestra como flex en pantallas medianas+ */}
                        <nav className="hidden md:flex items-center gap-4">
                            {/* Tu botón "Diagrama ER": Estilo Monocromático Profesional */}
                            <button onClick={handleOpen} className="cursor-pointer flex items-center gap-2.5 px-5 py-2.5 bg-neutral-900 border border-neutral-700 hover:bg-neutral-800 hover:border-neutral-600 text-white font-semibold rounded-lg transition-all text-sm shadow-sm group">
                                {/* Icono de diagrama en gris claro, se vuelve blanco en hover */}
                                <FaProjectDiagram className="text-lg text-neutral-400 group-hover:text-white transition-colors" />
                                Diagrama ER
                            </button>

                            {/* Aquí podrás agregar más botones en el futuro */}
                        </nav>

                        {/* --- BOTÓN DE MENÚ MÓVIL (Hamburguesa) --- */}
                        {/* md:hidden lo muestra solo en pantallas pequeñas */}
                        <div className="md:hidden flex items-center">
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="p-2.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900 border border-transparent hover:border-neutral-700 focus:outline-none focus:ring-1 focus:ring-neutral-500 transition-all"
                            >
                                <span className="sr-only">Abrir menú</span>
                                {/* Cambiamos el icono según el estado */}
                                {isMenuOpen ? (
                                    <FiX className="block h-6 w-6" /> // Icono de cerrar (X)
                                ) : (
                                    <FiMenu className="block h-6 w-6" /> // Icono de hamburguesa
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* --- MENÚ DESPLEGABLE (DROPDOWN) MÓVIL --- */}
                {/* Solo se muestra si isMenuOpen es true y en pantallas md:hidden */}
                <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden bg-neutral-950 border-t border-neutral-800 shadow-xl`}>
                    <nav className="px-3 pt-3 pb-4 space-y-1.5">
                        {/* Botón "Diagrama ER" versión móvil (ocupa todo el ancho) */}
                        <button className="flex items-center gap-3 w-full text-left px-4 py-3.5 rounded-lg text-base font-medium text-white hover:bg-neutral-900 transition-colors border border-transparent hover:border-neutral-800">
                            <FaProjectDiagram className="text-xl text-neutral-400" />
                            Diagrama ER
                        </button>

                        {/* Aquí podrás agregar más ítems de menú móvil luego */}
                    </nav>
                </div>
            </header>
        </>
    );
};

export default Header;