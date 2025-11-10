"use client"

import { useAppContext } from "@/contexts/AppContext"
import { LoginDto } from "@/interfaces/LoginDto"
import { LoginFormState } from "@/interfaces/LoginFormState"
import axios from "axios"
import { useRouter } from "next/navigation"
import { useState } from "react"
import Swal from "sweetalert2"

const formInitialState: LoginFormState = {
    email: '',
    password: ''
}

const LoginForm = () => {
    const { setLogin } = useAppContext();
    const router = useRouter();
    const [loginForm, setLoginForm] = useState<LoginFormState>(formInitialState)

    const changeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        const property = e.target.name;
        const value = e.target.value;
        setLoginForm({ ...loginForm, [property]: value })
    }  

    const postLogin = async (loginDto: LoginDto) => { 
        const result = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/users/login`, loginDto);
        return result.data;
    }

    const submitHandler = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const values = Object.values(loginForm);

        const completed: boolean = Object.values(loginForm).every((value) => {return !!value;} );
        if (!completed) {
            return Swal.fire("Faltan datos");
        }

        try {
            const loginInfo = await postLogin(loginForm);
            setLoginForm(formInitialState);
            Swal.fire("Inicio de sesión exitoso");
            router.push('/home');
            setLogin(loginInfo.user, loginInfo.token);
        }catch (error) {
            Swal.fire("Error al iniciar sesión");
        }
    }

    return (
        <form onSubmit={submitHandler}>
            <div className="flex flex-col gap-6 border-4 border-violet-700 bg-gray-800/80 rounded-xl p-8 w-full max-w-md mx-auto mt-24 shadow-2xl">
                <h2 className="text-3xl font-bold text-center text-violet-400 mb-4 drop-shadow-lg">Iniciar Sesión</h2>
                <div>
                    <label htmlFor="email" className="block mb-1 text-violet-200 font-semibold">Email</label>
                    <input
                        className="w-full border-2 border-gray-700 rounded-md px-3 py-2 bg-gray-900 text-white focus:outline-none focus:border-violet-500 transition"
                        type="text"
                        value={loginForm.email}
                        name="email"
                        onChange={changeHandler}
                        autoComplete="username"
                    />
                </div>
                <div>
                    <label htmlFor="password" className="block mb-1 text-violet-200 font-semibold">Password</label>
                    <input
                        className="w-full border-2 border-gray-700 rounded-md px-3 py-2 bg-gray-900 text-white focus:outline-none focus:border-violet-500 transition"
                        type="password"
                        value={loginForm.password}
                        name="password"
                        onChange={changeHandler}
                        autoComplete="current-password"
                    />
                </div>
                <button
                    className="bg-gradient-to-r from-violet-500 to-blue-500 text-white font-semibold px-6 py-2 rounded-lg shadow-lg hover:from-violet-600 hover:to-blue-600 transition transform hover:scale-105 mt-2"
                    type="submit"
                >
                    Iniciar Sesión
                </button>
            </div>
        </form>
    )
}

export default LoginForm;