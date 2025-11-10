"use client"

import { useAppContext } from "@/contexts/AppContext"

const UserProfile = () => {
    const { user } = useAppContext();
    if (!user) return <div className="text-center text-violet-400 py-8">Cargando Datos...</div>;

    return (
        <div
            className="max-w-md mx-auto mt-12 bg-gray-800 border-4 border-violet-700 rounded-xl shadow-2xl p-8 
                       flex flex-col gap-4 items-center 
                       transition-all duration-300 hover:shadow-[0_0_25px_rgba(150,0,255,0.6)] hover:-translate-y-1"
        >
            <h2 className="text-2xl font-bold text-violet-400 mb-4">Perfil de Usuario</h2>

            <div className="w-full flex flex-col gap-2">
                <div className="flex justify-between">
                    <span className="text-violet-200 font-semibold">Nombre:</span>
                    <span className="text-white">{user.name}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-violet-200 font-semibold">Email:</span>
                    <span className="text-white">{user.email}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-violet-200 font-semibold">Dirección:</span>
                    <span className="text-white">{user.address}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-violet-200 font-semibold">Teléfono:</span>
                    <span className="text-white">{user.phone}</span>
                </div>
            </div>
        </div>
    )
}

export default UserProfile
