import CartList from "@/components/CartList";
import React from "react";

const CartPage = () => {
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-850 to-gray-950 py-12 px-4">
      <h1 className="text-4xl font-bold text-center text-violet-400 mb-10 drop-shadow-lg">
        Carrito de Compras
      </h1>

      <p className="text-center text-gray-400 mb-12">
        Revisa tus productos antes de finalizar la compra
      </p>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-10">
        <CartList />

        
      </div>
    </div>
  );
};

export default CartPage;
