import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from 'react-router-dom';

const Layout = () => {
    return (
        // min-h-screen y flex-col son la clave para el "Sticky Footer"
        <div className="min-h-screen flex flex-col bg-[#171717]">
            
            {/* El Header se queda arriba */}
            <Header />
            
            {/* main actúa como contenedor. flex-grow empuja al footer hacia abajo */}
            <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Outlet />
            </main>
            
            {/* El Footer al final */}
            <Footer />
            
        </div>
    );
};

export default Layout;