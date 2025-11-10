import LoginForm from "@/components/LoginForm"
import Link from "next/link"

const LoginPage = () => {
  return (
    <div>
      <LoginForm/>
      <div className="flex justify-center mt-6">
        <p className="text-violet-200 text-lg">
          ¿No tienes cuenta?{" "}
          <Link
            href="/register"
            className="text-violet-400 font-semibold underline hover:text-blue-400 transition"
          >
            Regístrate
          </Link>
        </p>
      </div>
    </div>
  )
}

export default LoginPage