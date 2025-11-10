import Link from "next/link";


const ProductNotFound = () => {
  return (
        <div className="flex flex-col items-center justify-center h-96">
                <div className="bg-red-100 text-red-700 border border-red-400 rounded-md px-6 py-4 text-xl font-semibold shadow mb-6">
                    Producto no encontrado
                </div>
                <Link href="/products">
                    <button className="bg-blue-600 text-white px-5 py-2 rounded-md shadow hover:bg-blue-700 transition">
                        Volver a productos
                    </button>
                </Link>
            </div>
    );
}

export default ProductNotFound