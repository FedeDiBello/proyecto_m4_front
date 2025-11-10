import { IProduct } from '@/interfaces/IProduct';
import axios from 'axios';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';

const HomePage = async () => {
  const fetchedProducts = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/products`);
  const products: IProduct[] = fetchedProducts.data;

  return (
    <div className="min-h-screen bg-gray-800 py-12 text-white">
      <h2 className="text-3xl font-extrabold text-violet-400 drop-shadow-[0_0_10px_rgba(150,0,255,0.5)] text-center">
        Nuestros Productos
      </h2>

      <div className="flex flex-wrap justify-center gap-12 w-[90%] mx-auto bg-gray-700 p-8 rounded-lg shadow-xl">
        {products.map((product) => (
          <Link
            href={`/productDetail/${product.id}`}
            key={product.id}
            className="w-72 h-96 bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-all duration-300"
          >
            <ProductCard product={product} />
            <div className="flex justify-center mt-4">
              <button className="bg-gradient-to-r from-violet-600 to-blue-500 hover:from-violet-500 hover:to-blue-400 transition-all duration-300 text-white font-semibold py-2 px-4 rounded-lg shadow-lg hover:shadow-[0_0_20px_rgba(150,0,255,0.6)]">
                Ver Detalles
              </button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
