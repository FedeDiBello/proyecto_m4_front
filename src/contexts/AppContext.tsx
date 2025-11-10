"use client"

import { IAppContext } from "@/interfaces/IAppContext";
import { IProduct } from "@/interfaces/IProduct";
import { IUser } from "@/interfaces/IUser";
import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext<IAppContext>({
    user: null,
    token: null,
    isAuthenticated: false,
    cart: [],
    setLogin: () => {},
    logout: () => {},
    addProductToCart: () => {},
    removeProductFromCart: () => {},
    clearCart: () => {},
    getProductsQuantity: () => 0,
    isIncludedInCart: () => false,
    getCartTotal: () => 0,
    authActions: () => {},
});


const AppContextProvider = ({children}: {children: React.ReactNode}) => {
    const [user, setUser] = useState<IUser | null>(null)
    const [token, setToken] = useState<string | null>(null)
    const [cart, setCart] = useState<IProduct[]>([])
    const router = useRouter();
    
    const setLogin = (user: IUser, token: string) => {
        setUser(user);
        setToken(token);
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("token", token);
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        clearCart();
        localStorage.removeItem("user");
        localStorage.removeItem("token");
    }

    const addProductToCart = (product: IProduct) => {
        !isIncludedInCart(product.id) && setCart([...cart, product]);
    }

    const isIncludedInCart = (id: number) => {
        const found = cart.find(product => product.id == id);
        return !!found;
    }

    const removeProductFromCart = (id: number) => {
        setCart(cart.filter(product => product.id !== id));
    }

    const clearCart = () => {
        setCart([]);
    }

    const getProductsQuantity = () => {
        return cart.length;
    }

    const getCartTotal = () => {
        return cart.reduce((sum, product) => sum + product.price, 0);
    }

    const authActions = (func: () => void = () => {}) => {
        if(token && user) {
            func();
        } else { router.push('/login'); }
    }

    useEffect(() => {
        const user = localStorage.getItem("user");
        const token = localStorage.getItem("token");
        if (!user || !token) {
          return logout();
          
        }
    setUser(JSON.parse(user!));
    setToken(token);
    }, [])

    return (
  <AppContext.Provider
    value={{
      user,
      token,
      isAuthenticated: !!user && !!token,
      setLogin,
      logout,
      cart,
      addProductToCart,
      isIncludedInCart,
      removeProductFromCart,
      clearCart,
      getProductsQuantity,
      getCartTotal,
      authActions,
    }}
  >
    {children}
  </AppContext.Provider>
);
}

export const useAppContext = () => {
    return useContext(AppContext);
}

export default AppContextProvider