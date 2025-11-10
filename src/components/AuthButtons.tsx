import { useRouter } from "next/navigation";

const AuthButtons = () => {
    const router=useRouter();
  return (
    <div>
        <button onClick={() => {
          router.push('/login')
        }} className="text-lg font-semibold hover:text-violet-400">Login</button>
        <button onClick={() => {
          router.push('/register')
        }} className="text-lg font-semibold hover:text-violet-400">Registrarse</button>
      </div>
  )
}

export default AuthButtons