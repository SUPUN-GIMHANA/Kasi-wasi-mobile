import { useRouter } from "expo-router";
import { useEffect } from "react";


const router = useRouter();
export const useSplashRedirect = () => {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/auth/login");
    }, 3000);

    return () => clearTimeout(timer);
  }, []);
};
