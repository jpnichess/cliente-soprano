import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../Firebase/Firebase";
import { useNavigate } from "react-router-dom";
import { getAuth } from "firebase/auth";

function Requests() {
  const [requests, setRequests] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserRequests = async () => {
      const auth = getAuth();
      const user = auth.currentUser;

      if (!user) return; // avoids fetching if not logged in

      const q = query(
        collection(db, "requests"),
        where("userId", "==", user.uid) // ✅ only requests of the logged-in user
      );

      const querySnapshot = await getDocs(q);
      const list = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setRequests(list);
    };

    fetchUserRequests();
  }, []);

  if (requests.length === 0) {
    return <p style={{ textAlign: "center" }}>Nenhum chamado registrado.</p>;
  }

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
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
            <strong>Descrição:</strong> {request.description}
          </p>

          <p>
            <strong>Responsável:</strong> {request.responsiblePerson}
          </p>

          <p>
            <strong>Data do Registro:</strong>{" "}
            {new Date(request.registrationDate).toLocaleDateString()}
          </p>

          <p>
            <strong>Status:</strong> {request.status}
          </p>

          {request.image && (
            <div style={{ marginTop: "8px" }}>
              <img
                src={request.image}
                alt="Preview"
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
  );
}

export default Requests;
