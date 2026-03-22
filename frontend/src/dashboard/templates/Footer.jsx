const Footer = () => {
    // Obtenemos el año actual de forma dinámica
    const year = new Date().getFullYear();

    return (
        <footer className="bg-black border-t border-neutral-800 py-8 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-2">
                
                {/* Texto principal con tu nombre */}
                <p className="text-neutral-400 text-sm md:text-base">
                    Diseñado y desarrollado por <span className="text-neutral-200 font-semibold tracking-wide">Tobías Rafael Zamora Santos</span>
                </p>
                
                {/* Copyright sutil */}
                <p className="text-neutral-500 text-xs mt-1">
                    &copy; {year} Consultor SQL. Todos los derechos reservados.
                </p>
                
            </div>
        </footer>
    );
};

export default Footer;