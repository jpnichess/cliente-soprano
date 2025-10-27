// src/Components/AdminRequests.jsx
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../Firebase/Firebase";
import { useNavigate } from "react-router-dom";
import { getAuth } from "firebase/auth";
import Header from "../Header/Header";

function AdminRequests() {
  const [requests, setRequests] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAllRequests = async () => {
      const auth = getAuth();
      const user = auth.currentUser;

      if (!user) return;

      // ✅ Verificação de admin simples por e-mail
      const adminEmail = "gestor@empresa.com";
      if (user.email !== adminEmail) {
        alert("Acesso negado! Esta página é exclusiva para administradores.");
        navigate("/"); // redireciona o usuário comum
        return;
      }

      // 🔥 Busca todas as solicitações
      const querySnapshot = await getDocs(collection(db, "requests"));
      const list = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setRequests(list);
    };

    fetchAllRequests();
  }, [navigate]);

  if (requests.length === 0) {
    return <p style={{ textAlign: "center" }}>Nenhum chamado registrado.</p>;
  }

  return (
    <>
      <Header />
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
        <h1 style={{ textAlign: "center", marginBottom: "20px", marginTop: "6rem" }}>
          Painel do Gestor
        </h1>

        {requests.map((request) => (
          <div
            key={request.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "16px",
              marginBottom: "16px",
            }}
          >
            <h3 style={{ margin: "0 0 8px 0" }}>
              {request.productName} - {request.model}
            </h3>

            <p>
              <strong>Cliente:</strong> {request.userEmail}
            </p>

            <p>
              <strong>Problema:</strong> {request.problem}
            </p>

            <p>
              <strong>Responsável:</strong> {request.responsiblePerson}
            </p>

            <p>
              <strong>Status:</strong> {request.status}
            </p>

            <p>
              <strong>Data de Registro:</strong>{" "}
              {request.registrationDate
                ? new Date(request.registrationDate).toLocaleDateString()
                : ""}
            </p>

            {request.image && (
              <div style={{ marginTop: "8px" }}>
                <img
                  src={request.image}
                  alt="Evidência"
                  style={{ maxWidth: "200px", borderRadius: "4px" }}
                />
              </div>
            )}

            <button
              style={{
                marginTop: "10px",
                padding: "8px 12px",
                backgroundColor: "#007bff",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
              onClick={() => navigate(`/requests/${request.id}`)}
            >
              Ver Detalhes
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default AdminRequests;
