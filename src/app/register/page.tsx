import RegisterForm from "@/components/RegisterForm"
import Link from "next/link"

const RegisterPage = () => {
  return (
    <div>
      <RegisterForm/>
      <div className="flex justify-center mt-6">
        <p className="text-violet-200 text-lg">
          ¿Ya tienes cuenta?{" "}
          <Link
            href="/login"
            className="text-violet-400 font-semibold underline hover:text-blue-400 transition"
          >
            Inicia Sesión
          </Link>
        </p>
      </div>
    </div>
  )
}

export default RegisterPage