"use client"

import axios from "axios"
import { useAppContext } from "@/contexts/AppContext"
import { useEffect, useState } from "react";
import { IOrder } from "@/interfaces/IOrder";

const UserOrders = () => {
    const { token } = useAppContext();
    const [orders, setOrders] = useState<IOrder[]>([]);

    useEffect(() => {
        if (!token) return;
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/users/orders`, {
            headers: {
                authorization: token
            }
        }).then(res => setOrders(res.data))
    }, [token])

    if (!orders.length) {
        return (
            <div className="text-center text-violet-400 py-8">    
                No tienes órdenes registradas.
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-8 max-w-2xl mx-auto mt-10">
            
            {orders.map((ord) => (
                <div
                    key={ord.id}
                    className="bg-gray-800 border-2 border-violet-700 rounded-xl shadow-xl p-6 
                               transition-all duration-300 hover:shadow-[0_0_25px_rgba(150,0,255,0.6)] 
                               hover:-translate-y-1"
                >
                    <div>
                    
                    </div>
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-violet-300 font-semibold">Orden #{ord.id}</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold
                            ${ord.status === "completed"
                                ? "bg-green-600 text-white"
                                : "bg-yellow-500 text-gray-900"}`}>
                            {ord.status}
                        </span>
                    </div>
                    <div className="text-gray-400 text-sm mb-4">
                        Fecha: <span className="text-white">{ord.date}</span>
                    </div>
                    <div className="flex flex-col gap-2">
                        {ord.products.map((prod) => (
                            <div
                                key={prod.id}
                                className="flex justify-between items-center bg-gray-900/70 rounded-md px-4 py-2"
                            >
                                <span className="text-white">{prod.name}</span>
                                <span className="text-violet-400 font-semibold">${prod.price}</span>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    )
}

export default UserOrders