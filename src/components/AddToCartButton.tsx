"use client"

import { useAppContext } from "@/contexts/AppContext"
import { IProduct } from "@/interfaces/IProduct"

const AddToCartButton = ({ product }: { product: IProduct }) => {
    const { addProductToCart, isIncludedInCart, removeProductFromCart, authActions } = useAppContext();
    const includedInCart = isIncludedInCart(product.id);

    const clickHandler = () => {
        includedInCart 
        ? authActions(() => removeProductFromCart(product.id))
        : authActions(() => addProductToCart(product));
    }

    return (
        <button
            disabled={product.stock === 0}
            onClick={clickHandler}
            className={`flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3 rounded-lg font-semibold text-white transition ${
                product.stock === 0
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 shadow-md"
            }`}
        >
            <span>{includedInCart ? "Remover del carrito" : "Agregar al Carrito"}</span>
        </button>
    )
}

export default AddToCartButton