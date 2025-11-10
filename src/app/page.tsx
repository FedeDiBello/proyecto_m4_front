export default function LandingContent() {
  return (
    <main className="flex flex-col items-center justify-center text-center flex-grow px-6 py-20 bg-gradient-to-b from-violet-900 via-purple-900 to-gray-900 text-white">

      <section className="mb-24">
        <h1 className="text-6xl font-extrabold mb-6 drop-shadow-lg">
          Meca Store
        </h1>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Descubrí productos tecnológicos de última generación al mejor precio.
          Innovación, calidad y estilo en un solo lugar.
        </p>
        <a
          href="/home"
          className="bg-gradient-to-r from-violet-500 to-blue-500 text-white font-semibold px-8 py-3 rounded-lg shadow-lg hover:from-violet-600 hover:to-blue-600 transition transform hover:scale-105"
        >
          Explorar Productos
        </a>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-6xl w-full">
        <div className="bg-gray-800/70 p-6 rounded-xl text-center shadow-lg border border-violet-700 hover:shadow-violet-600/30 transition">
          <h3 className="text-2xl font-semibold text-violet-300 mb-2">
            Productos Premium
          </h3>
          <p className="text-gray-400">
            Tecnología avanzada y componentes de primera línea.
          </p>
        </div>

        <div className="bg-gray-800/70 p-6 rounded-xl text-center shadow-lg border border-violet-700 hover:shadow-violet-600/30 transition">
          <h3 className="text-2xl font-semibold text-violet-300 mb-2">
            Envíos Rápidos
          </h3>
          <p className="text-gray-400">
            Entregas seguras en 24 a 48 horas a todo el país.
          </p>
        </div>

        <div className="bg-gray-800/70 p-6 rounded-xl text-center shadow-lg border border-violet-700 hover:shadow-violet-600/30 transition">
          <h3 className="text-2xl font-semibold text-violet-300 mb-2">
            Garantía Total
          </h3>
          <p className="text-gray-400">
            Devolución y soporte técnico sin complicaciones.
          </p>
        </div>
      </section>
    </main>
  );
}