import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../Firebase/Firebase";
import "./newRequest.scss";

function NewRequest() {
  // Product Information
  const [productName, setProductName] = useState("");
  const [model, setModel] = useState("");
  const [serialNumber, setSerialNumber] = useState("");

  // Maintenance Details
  const [problem, setProblem] = useState("");
  const [description, setDescription] = useState("");
  const [responsiblePerson, setResponsiblePerson] = useState("");
  const [status, setStatus] = useState("Pendente");
  const [registrationDate, setRegistrationDate] = useState("");

  // Evidence
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (
      !productName ||
      !model ||
      !serialNumber ||
      !problem ||
      !description ||
      !responsiblePerson ||
      !registrationDate
    ) {
      return alert("Preencha todos os campos obrigatórios!");
    }

    const user = auth.currentUser; // ✅ Get logged-in user
    if (!user) {
      alert("Você precisa estar logado para registrar uma manutenção!");
      return;
    }

    try {
      await addDoc(collection(db, "requests"), {
        productName,
        model,
        serialNumber,
        problem,
        description,
        responsiblePerson,
        status,
        registrationDate,
        image,
        createdAt: serverTimestamp(),
        userId: user.uid,
        userEmail: user.email,
      });

      alert("Relatório de manutenção registrado com sucesso!");

      // Reset fields
      setProductName("");
      setModel("");
      setSerialNumber("");
      setProblem("");
      setDescription("");
      setResponsiblePerson("");
      setStatus("Pendente");
      setRegistrationDate("");
      setImage(null);
      setPreview(null);
    } catch (error) {
      console.error("Erro ao registrar manutenção:", error);
      alert("Erro ao cadastrar!");
    }
  };

  return (
    <div className="new-request-container">
      <h1 className="title">Registrar Manutenção</h1>

      <div className="section">
        <h2 className="section-title">Informações do produto</h2>
        <input
          type="text"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          placeholder="Nome do produto"
          className="input-field"
        />
        <input
          type="text"
          value={model}
          onChange={(e) => setModel(e.target.value)}
          placeholder="Modelo"
          className="input-field"
        />
        <input
          type="text"
          value={serialNumber}
          onChange={(e) => setSerialNumber(e.target.value)}
          placeholder="Número de Série"
          className="input-field"
        />
      </div>

      <div className="section">
        <h2 className="section-title">Detalhes da Manutenção</h2>
        <input
          type="text"
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
          placeholder="Problema Reportado"
          className="input-field"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Descrição detalhada da manutenção realizada"
          className="textarea-field"
        />
        <input
          type="text"
          value={responsiblePerson}
          onChange={(e) => setResponsiblePerson(e.target.value)}
          placeholder="Responsável"
          className="input-field"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="select-field"
        >
          <option value="Pendente">Pendente</option>
          <option value="Em andamento">Em andamento</option>
          <option value="Concluída">Concluída</option>
        </select>
        <input
          type="date"
          value={registrationDate}
          onChange={(e) => setRegistrationDate(e.target.value)}
          className="input-field"
        />
      </div>

      <div className="section">
        <h2 className="section-title">Evidências</h2>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="input-field"
        />
        {preview && (
          <img src={preview} alt="Preview" className="preview-image" />
        )}
      </div>

      <button className="submit-btn" onClick={handleSubmit}>
        Registrar Manutenção
      </button>
    </div>
  );
}

export default NewRequest;
