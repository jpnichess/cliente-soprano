import Header from "../Header/Header";
import { useNavigate } from "react-router-dom";
import Requests from "../Requests/Requests";

function MainPage() {
  const navigate = useNavigate();
  return (
    <>
      <Header />
      <div>
        <h1>Bem vindo ao suporte da Soprano</h1>
      </div>
      <div>
         <button
        onClick={() => navigate("/new-request")}
        style={{
          padding: "10px 20px",
          backgroundColor: "#004579",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Registrar Nova Manutenção
      </button>

      <Requests />
      </div>
    </>
  );
}
export default MainPage;
