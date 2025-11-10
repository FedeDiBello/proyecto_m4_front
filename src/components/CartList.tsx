"use client";
import Image from "next/image";
import { useAppContext } from "@/contexts/AppContext";
import EmptyCart from "./EmptyCart";
import Swal from "sweetalert2";
import axios from "axios";
import { useRouter } from "next/navigation";



const CartList = () => {
  const { cart, removeProductFromCart, getCartTotal, clearCart, token } = useAppContext();
  const router = useRouter();

const clearHandler = () => {
  Swal.fire({
    title: '¿Estás seguro?',
    text: "¡No podrás revertir esto!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#7c3aed', 
    cancelButtonColor: '#d33',
    confirmButtonText: 'Sí, vaciar carrito',
    cancelButtonText: 'Cancelar'
  }).then((result) => {
    if (result.isConfirmed) {
      clearCart();
      Swal.fire(
        '¡Vaciado!',
        'Tu carrito ha sido vaciado.',
        'success'
      );
    }
  });
}

const postCheckOut = async(body: {products: number[]}) => {
  await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/orders`, body, {
    headers: {
      authorization: token,
    }
  });
}

const checkoutHandler = async() => {
  if(!cart.length) return;
  const idsSet = new Set(cart.map(p => p.id))
  const idsArray = Array.from(idsSet);
  try {
    await postCheckOut({products:idsArray})
    clearCart();
    Swal.fire("Compra realizada con éxito");
    router.push("/dashboard");
  } catch (error) {
    Swal.fire("Error al realizar la compra");
  }
}

  if (cart.length === 0) {
    return <EmptyCart />;
  }

  return (
    <div className="flex flex-col gap-8">

      <div className="flex flex-col gap-6">
        {cart.map((prod) => (
          <div
            key={prod.id}
            className="flex items-center justify-between bg-gray-800/80 border border-violet-700/40 rounded-xl p-5 shadow-lg hover:shadow-violet-900/30 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-gray-700">
                <Image
                  src={prod.image || "/placeholder.jpg"}
                  alt={prod.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-100">{prod.name}</h3>
                <p className="text-gray-400 text-sm line-clamp-2 max-w-xs">
                  {prod.description}
                </p>
                <p className="text-violet-400 font-semibold mt-1">
                  ${prod.price}
                </p>
              </div>
            </div>
            <button
              onClick={() => removeProductFromCart(prod.id)}
              className="text-red-400 hover:text-red-500 font-medium"
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>

      <div className="bg-gray-800/90 backdrop-blur-md rounded-xl p-6 shadow-2xl border border-violet-700/40 h-fit">
      <h2 className="text-xl font-semibold text-gray-100 mb-4">
       Resumen del Pedido
      </h2>

      <div className="text-gray-300 space-y-3 mb-6">
        <div className="flex justify-between">
         <span>Subtotal ({cart.length} productos)</span>
          <span>${getCartTotal()}</span>
        </div>

      <div className="flex justify-between">
       <span>Envío</span>
       <span className="text-green-400">Gratis</span>
      </div>

      <hr className="border-gray-700 my-4" />

      <div className="flex justify-between text-lg font-semibold">
        <span>Total</span>
        <span className="text-violet-400">${getCartTotal()}</span>
      </div>
    </div>

    <button
      onClick={checkoutHandler}
      className="w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold py-2 rounded-lg shadow-md transition-all"
    >
      Finalizar Compra
    </button>

    <button className="block mx-auto mt-4 text-sm text-gray-400 hover:text-violet-300 transition">
      ← Seguir Comprando
    </button>

    <button
      onClick={clearHandler}
      className="block mx-auto mt-4 text-sm text-gray-400 hover:text-violet-300 transition"
    >
      Vaciar Carrito
    </button>
    </div>
  </div>
  );
};

export default CartList;