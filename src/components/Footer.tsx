import Link from "next/link";

const Footer = () => {
  return (
    <div className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">

        <div className="flex flex-col items-center">
          <h3 className="text-2xl font-semibold mb-4 text-violet-400">Productos Premium</h3>
          <p className="text-center text-lg">Tecnología de última generación</p>
        </div>


        <div className="flex flex-col items-center">
          <h3 className="text-2xl font-semibold mb-4 text-violet-400">Envío Rápido</h3>
          <p className="text-center text-lg">Entrega en 24-48 horas</p>
        </div>


        <div className="flex flex-col items-center">
          <h3 className="text-2xl font-semibold mb-4 text-violet-400">Garantía Total</h3>
          <p className="text-center text-lg">Soporte y garantía extendida</p>
        </div>
      </div>

      <div className="mt-12 text-center">
        <p className="text-lg">
          &copy; 2025 MecaStore. Todos los derechos reservados.
        </p>
       <div className="mt-4">
        <Link href="/terms" className="text-violet-400 hover:text-violet-500 mx-4">
            Términos y Condiciones
        </Link>
        <Link href="/privacy" className="text-violet-400 hover:text-violet-500 mx-4">
           Política de Privacidad
        </Link>
        </div>
      </div>
    </div>
  );
};

export default Footer;
