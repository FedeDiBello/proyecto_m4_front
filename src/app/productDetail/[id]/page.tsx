import AddToCartButton from "@/components/AddToCartButton";
import ProductNotFound from "@/components/ProductNotFound";
import { IProduct } from "@/interfaces/IProduct";
import ProductDetailPageProps from "@/interfaces/ProductDetailPageProps";
import axios from "axios";
import Link from "next/link";


const ProductDetailPage = async ({ params }: ProductDetailPageProps) => {
  const { id } = await params;

  const fetchedProducts = await axios.get(
    `${process.env.NEXT_PUBLIC_API_URL}/products`
  );
  const products: IProduct[] = fetchedProducts.data;
  const product: IProduct | undefined = products.find(
    (prod) => prod.id == Number(id)
  );

  if (!product) return <ProductNotFound />;

  return (
    <div className="max-w-6xl mx-auto py-16 px-4 sm:px-8">
      <Link
        href="/home"
        className="text-blue-600 hover:underline font-medium mb-6 inline-block"
      >
        ← Volver a productos
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white shadow-lg rounded-2xl p-8">

        <div className="flex justify-center items-center">
          <div className="relative">
            <img
              src={product.image || "/placeholder.png"}
              alt={product.name}
              className="w-full max-w-sm rounded-xl shadow-md object-cover"
            />
            {product.stock > 0 && (
              <span className="absolute top-3 left-3 bg-green-500 text-white text-sm px-3 py-1 rounded-full shadow">
                En Stock
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            {product.name}
          </h1>

          <p className="text-2xl font-semibold text-blue-600 mb-2">
            ${product.price.toFixed(2)}{" "}
            <span className="text-gray-500 text-sm">USD</span>
          </p>

          <h3 className="font-semibold text-gray-700 mt-4 mb-2">
            Descripción
          </h3>
          <p className="text-gray-600 leading-relaxed mb-6">
            {product.description}
          </p>

          <p className="text-gray-700 font-medium mb-8">
            <span className="font-semibold">Disponibilidad:</span>{" "}
            {product.stock > 0 ? (
              <span className="text-green-600">
                {product.stock} unidades disponibles
              </span>
            ) : (
              <span className="text-red-600">Agotado</span>
            )}
          </p>

          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
