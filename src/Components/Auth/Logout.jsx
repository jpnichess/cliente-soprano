import { auth } from "../Firebase/Firebase";

import { signOut } from "firebase/auth";

import { LogOut } from "lucide-react";

import "./auth.scss";

function Logout({ user }) {
  const handleLogout = () => {
    signOut(auth)
      .then(() => {
        console.log(
          `Logout realizado para o usuário: ${user.displayName || user.email}`
        );
      })
      .catch((error) => {
        console.error("Erro ao fazer logout:", error);
      });
  };

  return (
    <div className="auth">
      <button onClick={handleLogout} className="logout_btn">
        Sair <LogOut /> 
      </button>
    </div>
  );
}

export default Logout;
