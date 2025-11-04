import { useEffect } from "react";
import useAuth from "@/utils/useAuth";

export default function LogoutPage() {
  const { signOut } = useAuth();

  useEffect(() => {
    const handleLogout = async () => {
      await signOut({
        callbackUrl: "/",
        redirect: true,
      });
    };
    handleLogout();
  }, [signOut]);

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-white dark:bg-[#121212]">
      <div className="text-center">
        <p className="text-[#666666] dark:text-[#B0B0B0]">Signing you out...</p>
      </div>
    </div>
  );
}
