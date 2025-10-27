import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../Firebase/Firebase";

function RequestDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);

  const [productName, setProductName] = useState("");
  const [model, setModel] = useState("");
  const [serialNumber, setSerialNumber] = useState("");
  const [problem, setProblem] = useState("");
  const [description, setDescription] = useState("");
  const [responsiblePerson, setResponsiblePerson] = useState("");
  const [status, setStatus] = useState("Pendente");
  const [registrationDate, setRegistrationDate] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        const ref = doc(db, "requests", id);
        const snapshot = await getDoc(ref);
        if (snapshot.exists()) {
          const data = snapshot.data();
          setRequest({ id: snapshot.id, ...data });

          // Fill form
          setProductName(data.productName || "");
          setModel(data.model || "");
          setSerialNumber(data.serialNumber || "");
          setProblem(data.problem || "");
          setDescription(data.description || "");
          setResponsiblePerson(data.responsiblePerson || "");
          setStatus(data.status || "Pendente");
          setRegistrationDate(
            data.registrationDate
              ? new Date(data.registrationDate).toISOString().split("T")[0]
              : ""
          );
          setImage(data.image || null);
          setPreview(data.image || null);
        } else {
          alert("Chamado não encontrado!");
          navigate("/");
        }
      } catch (error) {
        console.error("Erro ao buscar chamado:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRequest();
  }, [id, navigate]);

  if (loading) return <p>Carregando...</p>;
  if (!request) return <p>Chamado não encontrado.</p>;

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
      setImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const saveChanges = async () => {
    try {
      const ref = doc(db, "requests", request.id);
      await updateDoc(ref, {
        productName,
        model,
        serialNumber,
        problem,
        description,
        responsiblePerson,
        status,
        registrationDate,
        image,
      });
      alert("Chamado atualizado com sucesso!");
      setEditMode(false);
      setRequest({
        ...request,
        productName,
        model,
        serialNumber,
        problem,
        description,
        responsiblePerson,
        status,
        registrationDate,
        image,
      });
    } catch (error) {
      console.error("Erro ao salvar alterações:", error);
      alert("Falha ao atualizar chamado.");
    }
  };

  const cancelRequest = async () => {
    if (!window.confirm("Deseja realmente cancelar este chamado?")) return;
    try {
      await deleteDoc(doc(db, "requests", request.id));
      alert("Chamado cancelado com sucesso!");
      navigate("/");
    } catch (error) {
      console.error("Erro ao cancelar chamado:", error);
      alert("Falha ao cancelar chamado.");
    }
  };

  return (
    <div
      style={{
        maxWidth: 600,
        margin: "20px auto",
        padding: 20,
        border: "1px solid #ccc",
        borderRadius: 8,
      }}
    >
      <h2 style={{ textAlign: "center" }}>Detalhes do Chamado</h2>

      {editMode ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <input
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            placeholder="Produto"
          />
          <input
            value={model}
            onChange={(e) => setModel(e.target.value)}
            placeholder="Modelo"
          />
          <input
            value={serialNumber}
            onChange={(e) => setSerialNumber(e.target.value)}
            placeholder="Serial"
          />
          <input
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            placeholder="Tipo de Problema"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Descrição"
          ></textarea>
          <input
            value={responsiblePerson}
            onChange={(e) => setResponsiblePerson(e.target.value)}
            placeholder="Responsável"
          />
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="Pendente">Pendente</option>
            <option value="Em Andamento">Em Andamento</option>
            <option value="Concluído">Concluído</option>
          </select>
          <input
            type="date"
            value={registrationDate}
            onChange={(e) => setRegistrationDate(e.target.value)}
          />
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {preview && (
            <img src={preview} alt="Preview" style={{ maxWidth: 200 }} />
          )}
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={saveChanges}>Salvar</button>
            <button onClick={() => setEditMode(false)}>Cancelar</button>
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <p>
            <strong>Produto:</strong> {request.productName}
          </p>
          <p>
            <strong>Modelo:</strong> {request.model}
          </p>
          <p>
            <strong>Serial:</strong> {request.serialNumber}
          </p>
          <p>
            <strong>Tipo de Problema:</strong> {request.problem}
          </p>
          <p>
            <strong>Descrição:</strong> {request.description}
          </p>
          <p>
            <strong>Responsável:</strong> {request.responsiblePerson}
          </p>
          <p>
            <strong>Status:</strong> {request.status}
          </p>
          <p>
            <strong>Data de Registro:</strong>{" "}
            {new Date(request.registrationDate).toLocaleDateString()}
          </p>
          {request.image && (
            <img src={request.image} alt="Preview" style={{ maxWidth: 200 }} />
          )}
          <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
            <button onClick={() => setEditMode(true)}>Editar</button>
            <button
              onClick={cancelRequest}
              style={{ backgroundColor: "red", color: "white" }}
            >
              Cancelar Chamado
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default RequestDetail;
