"use client";
import { Menu, X } from "lucide-react";  
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAppContext } from "@/contexts/AppContext";
import { useEffect, useState } from "react";

const NavBar = () => {
  const { isAuthenticated, logout, getProductsQuantity, authActions } = useAppContext();
  const productsQuantity = getProductsQuantity();
  const router = useRouter();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  const handleLogout = () => {
    logout();  
    router.push("/login"); 
  };

  return (
    <motion.div
      className={`fixed w-full top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-gray-900/95 backdrop-blur-xl shadow-lg py-2" : "bg-gray-900/80 backdrop-blur-md py-4"
      }`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="flex justify-between items-center px-6">
        <motion.div whileHover={{ scale: 1.05 }}>
          <Link href="/" className="flex items-center text-2xl font-bold text-violet-400 hover:text-violet-500">
            <img src="/images/LogoMS.png" alt="Meca Store Logo" className="h-18 mr-16" />
          </Link>
        </motion.div>

        <div className="md:hidden">
          <motion.button whileTap={{ scale: 0.9 }} onClick={() => setMenuOpen(!menuOpen)} className="text-white">
            {menuOpen ? <X size={28} /> : <Menu size={28} />}  
          </motion.button>
        </div>

        <div className="hidden md:flex space-x-12 mx-auto">
          <motion.div whileHover={{ scale: 1.1 }}>
            <Link href="/home" className="text-lg font-semibold hover:text-violet-400">
              Productos
            </Link>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.1 }}
            onClick={() => authActions(() => router.push("/dashboard"))}
            className="text-lg font-semibold hover:text-violet-400 cursor-pointer"
          >
            Dashboard
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.1 }}
            onClick={() => authActions(() => router.push("/cart"))}
            className="text-lg font-semibold hover:text-violet-400 flex items-center gap-2 cursor-pointer"
          >
            Carrito
            {!!productsQuantity && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="ml-1 bg-gradient-to-r from-violet-500 to-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg"
              >
                {productsQuantity}
              </motion.span>
            )}
          </motion.div>
        </div>

        <div className="hidden md:flex space-x-6">
          {isAuthenticated ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout} 
              className="bg-gradient-to-r from-violet-500 to-blue-500 text-white px-6 py-2 rounded-lg shadow-lg hover:from-violet-600 hover:to-blue-600 transition duration-300"
            >
              Cerrar sesión
            </motion.button>
          ) : (
            <div className="flex space-x-6">
              <motion.div whileHover={{ scale: 1.05 }}>
                <Link
                  href="/login"
                  className="bg-gradient-to-r from-violet-500 to-blue-500 text-white px-6 py-2 rounded-lg shadow-lg hover:from-violet-600 hover:to-blue-600 transition duration-300"
                >
                  Iniciar sesión
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }}>
                <Link
                  href="/register"
                  className="bg-gradient-to-r from-violet-500 to-blue-500 text-white px-6 py-2 rounded-lg shadow-lg hover:from-violet-600 hover:to-blue-600 transition duration-300"
                >
                  Registrarse
                </Link>
              </motion.div>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden flex flex-col items-center space-y-4 py-4 bg-gray-800/95"
          >
            <Link href="/home" className="text-lg hover:text-violet-400" onClick={() => setMenuOpen(false)}>
              Productos
            </Link>
            <div
              onClick={() => {
                setMenuOpen(false);
                authActions(() => router.push("/dashboard"));
              }}
              className="text-lg hover:text-violet-400 cursor-pointer"
            >
              Dashboard
            </div>
            <div
              onClick={() => {
                setMenuOpen(false);
                authActions(() => router.push("/cart"));
              }}
              className="text-lg hover:text-violet-400 cursor-pointer flex items-center gap-2"
            >
              Carrito
              {!!productsQuantity && (
                <span className="ml-1 bg-gradient-to-r from-violet-500 to-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                  {productsQuantity}
                </span>
              )}
            </div>

            {isAuthenticated ? (
              <button
                onClick={() => {
                  handleLogout(); 
                  setMenuOpen(false);
                }}
                className="bg-gradient-to-r from-violet-500 to-blue-500 text-white px-6 py-2 rounded-lg shadow-lg hover:from-violet-600 hover:to-blue-600 transition duration-300"
              >
                Cerrar sesión
              </button>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="bg-gradient-to-r from-violet-500 to-blue-500 text-white px-6 py-2 rounded-lg shadow-lg hover:from-violet-600 hover:to-blue-600 transition duration-300"
                >
                  Iniciar sesión
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMenuOpen(false)}
                  className="bg-gradient-to-r from-violet-500 to-blue-500 text-white px-6 py-2 rounded-lg shadow-lg hover:from-violet-600 hover:to-blue-600 transition duration-300"
                >
                  Registrarse
                </Link>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default NavBar;
