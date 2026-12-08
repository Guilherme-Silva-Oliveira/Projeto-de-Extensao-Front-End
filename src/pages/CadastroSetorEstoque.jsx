import "./CadastroSetorEstoque.css";
import NavBar from "../components/NavBar";
import InputForm from "../components/InputForm";
import MainButton from "../components/MainButton";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../provider/api";

function CadastroSetorEstoque() {
    const navigate = useNavigate();
    const [identificadorSetor, setIdentificadorSetor] = useState("");
    const [erro, setErro] = useState("");
    const [carregando, setCarregando] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        const identificador = identificadorSetor.trim();

        if (!identificador) {
            setErro("Informe o identificador do setor.");
            return;
        }

        setErro("");
        setCarregando(true);

        try {
            await api.post("/v1/setores", {
                almoxarifadoId: 1,
                identificadorSetor: identificador,
            });
            navigate(-1);
        } catch (error) {
            console.error("Erro ao cadastrar setor de estoque:", error);
            setErro(
                error.response?.data?.message ||
                "Não foi possível cadastrar o setor. Verifique os dados e tente novamente."
            );
        } finally {
            setCarregando(false);
        }
    }

    return (
        <div className="page-container">
            <NavBar mostrarLinks={true} mostrarVoltar={true} />

            <main className="cadastro-container">
                <h1 className="titulo-cadastro">CADASTRO DE SETOR DE ESTOQUE</h1>
                <div className="linha-laranja"></div>

                <form className="cadastro-form" onSubmit={handleSubmit}>
                    <div className="cadastro-field">
                        <InputForm
                            titulo="Identificador do Setor:"
                            placeholder="Setor D"
                            value={identificadorSetor}
                            onChange={(event) => setIdentificadorSetor(event.target.value)}
                            required
                        />
                    </div>

                    {erro && <p className="cadastro-error" role="alert">{erro}</p>}

                    <div className="cadastro-actions">
                        <MainButton
                            texto={carregando ? "Cadastrando..." : "Cadastrar"}
                            cor="#0A086B"
                            type="submit"
                            disabled={carregando}
                        />
                        <MainButton
                            texto="Cancelar"
                            cor="#FF4B09"
                            onClick={() => navigate(-1)}
                            disabled={carregando}
                        />
                    </div>
                </form>
            </main>
        </div>
    );
}

export default CadastroSetorEstoque;
