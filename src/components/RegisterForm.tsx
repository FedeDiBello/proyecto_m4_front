"use client";

import { RegisterDto } from "@/interfaces/RegisterDto";
import { RegisterFormState } from "@/interfaces/RegisterFormState";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Swal from "sweetalert2";

const formInitialState: RegisterFormState = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  phone: "",
  address: "",
};

const RegisterForm = () => {
  const router = useRouter();
  const [registerForm, setRegisterForm] = useState<RegisterFormState>(formInitialState);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const changeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const property = e.target.name;
    const value = e.target.value;


    if (["name", "address", "phone"].includes(property)) {
      const regex = /[^a-zA-Z0-9\s]/;
      if (regex.test(value)) return;
    }

    const updatedForm = { ...registerForm, [property]: value };
    setRegisterForm(updatedForm);

 
    if (property === "confirmPassword" || property === "password") {
      if (updatedForm.password && updatedForm.confirmPassword && updatedForm.password !== updatedForm.confirmPassword) {
        setErrors((prev) => ({ ...prev, confirmPassword: "Las contraseñas no coinciden." }));
      } else {
        setErrors((prev) => {
          const { confirmPassword, ...rest } = prev;
          return rest;
        });
      }
    }
  };

  const postRegister = async (RegisterDto: RegisterDto) => {
    await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/users/register`, RegisterDto);
  };

  const validateForm = () => {
    const { name, email, password, confirmPassword, phone, address } = registerForm;
    const newErrors: { [key: string]: string } = {};

    if (!name || !email || !password || !confirmPassword || !phone || !address) {
      newErrors.general = "Todos los campos son obligatorios.";
    }

    if (name && name.length > 25) {
      newErrors.name = "El nombre no debe exceder los 25 caracteres.";
    }

    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (email && !emailPattern.test(email)) {
      newErrors.email = "El correo electrónico no tiene un formato válido.";
    }

    if (password.length > 10) {
      newErrors.password = "La contraseña no debe exceder los 10 caracteres.";
    }

    if (password.length < 6) {
      newErrors.password = "La contraseña debe tener al menos 6 caracteres.";
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = "Las contraseñas no coinciden.";
    }

    const phonePattern = /^[0-9]{10}$/;
    if (phone && !phonePattern.test(phone)) {
      newErrors.phone = "El número de teléfono no es válido.";
    }

    if (address && address.length > 25) {
      newErrors.address = "La dirección no debe exceder los 25 caracteres.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const isValid = validateForm();
    if (!isValid) {
      return Swal.fire("Por favor, corrige los errores del formulario.");
    }

    try {
      const { name, email, password, phone, address } = registerForm;
      const registerData = { name, email, password, phone, address };

      await postRegister(registerData);
      setRegisterForm(formInitialState);
      Swal.fire("Usuario registrado con éxito");
      router.push("/login");
    } catch (error: any) {
      console.error("Error al registrar:", error.response?.data || error.message);
      Swal.fire("Error al registrar el usuario");
    }
  };

  return (
    <form onSubmit={submitHandler}>
      <div className="flex flex-col gap-6 border-4 border-violet-700 bg-gray-800/80 rounded-xl p-8 w-full max-w-md mx-auto mt-24 shadow-2xl">
        <h2 className="text-3xl font-bold text-center text-violet-400 mb-4 drop-shadow-lg">
          Registro
        </h2>


        <div>
          <label htmlFor="name" className="block mb-1 text-violet-200 font-semibold">
            Nombre Completo
          </label>
          <input
            className="w-full border-2 border-gray-700 rounded-md px-3 py-2 bg-gray-900 text-white 
                       focus:outline-none focus:border-violet-500 transition"
            type="text"
            value={registerForm.name}
            name="name"
            onChange={changeHandler}
            maxLength={25}
          />
          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
        </div>


        <div>
          <label htmlFor="email" className="block mb-1 text-violet-200 font-semibold">
            Email
          </label>
          <input
            className="w-full border-2 border-gray-700 rounded-md px-3 py-2 bg-gray-900 text-white 
                       focus:outline-none focus:border-violet-500 transition"
            type="text"
            value={registerForm.email}
            name="email"
            onChange={changeHandler}
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
        </div>


        <div>
          <label htmlFor="password" className="block mb-1 text-violet-200 font-semibold">
            Password
          </label>
          <input
            className="w-full border-2 border-gray-700 rounded-md px-3 py-2 bg-gray-900 text-white 
                       focus:outline-none focus:border-violet-500 transition"
            type="password"
            value={registerForm.password}
            name="password"
            onChange={changeHandler}
            maxLength={10}
          />
          {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
        </div>


        <div>
          <label htmlFor="confirmPassword" className="block mb-1 text-violet-200 font-semibold">
            Confirmar contraseña
          </label>
          <input
            className="w-full border-2 border-gray-700 rounded-md px-3 py-2 bg-gray-900 text-white 
                       focus:outline-none focus:border-violet-500 transition"
            type="password"
            value={registerForm.confirmPassword}
            name="confirmPassword"
            onChange={changeHandler}
          />
          {errors.confirmPassword && (
            <p className="text-red-500 text-sm">{errors.confirmPassword}</p>
          )}
        </div>


        <div>
          <label htmlFor="phone" className="block mb-1 text-violet-200 font-semibold">
            Número de teléfono
          </label>
          <input
            className="w-full border-2 border-gray-700 rounded-md px-3 py-2 bg-gray-900 text-white 
                       focus:outline-none focus:border-violet-500 transition"
            type="tel"
            value={registerForm.phone}
            name="phone"
            onChange={changeHandler}
            maxLength={10}
          />
          {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
        </div>


        <div>
          <label htmlFor="address" className="block mb-1 text-violet-200 font-semibold">
            Dirección
          </label>
          <input
            className="w-full border-2 border-gray-700 rounded-md px-3 py-2 bg-gray-900 text-white 
                       focus:outline-none focus:border-violet-500 transition"
            type="text"
            value={registerForm.address}
            name="address"
            onChange={changeHandler}
            maxLength={25}
          />
          {errors.address && <p className="text-red-500 text-sm">{errors.address}</p>}
        </div>


        <button
          className="bg-gradient-to-r from-violet-500 to-blue-500 text-white font-semibold px-6 py-2 
                     rounded-lg shadow-lg hover:from-violet-600 hover:to-blue-600 transition"
          type="submit"
        >
          Registrarse
        </button>
      </div>
    </form>
  );
};

export default RegisterForm;
