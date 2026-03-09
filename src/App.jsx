import { useEffect, useState } from 'react';
import { getHospitais, updateHospital, deleteHospital, createHospital } from './Services/api';

function App() {
    const [hospitais, setHospitais] = useState([]);


    const [novoHospital, setNovoHospital] = useState({
        nome: '',
        telefone: '',
        cnpj: ''
    });


    const handleChange = (e) => {
        const { name, value } = e.target;
        setNovoHospital({ ...novoHospital, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editandoId) {

                await updateHospital(editandoId, novoHospital);
                setEditandoId(null); // Sai do modo edição
                alert("Hospital atualizado com sucesso!");
            } else {

                await createHospital(novoHospital);
                alert("Hospital cadastrado com sucesso!");
            }

            setNovoHospital({ nome: '', cnpj: '', telefone: '' });
            carregarHospitais();
        } catch (error) {
            console.error("Erro na operação:", error);
            alert("Erro ao processar. Verifique o console.");
        }
    };


    const carregarHospitais = async () => {
        const response = await getHospitais();
        setHospitais(response.data);
    };

    useEffect(() => {
        const fetchData = async () => {
            const response = await getHospitais();
            setHospitais(response.data);
        };
        fetchData();
    }, []);


    const handleUpdate = async (id) => {
        const hospitalAtual = hospitais.find(h => h.id === id);

        const novoNome = prompt("Novo nome do Hospital:", hospitalAtual.nome);

        if (novoNome && novoNome !== hospitalAtual.nome) {
            try {
                const objetoAtualizado = {
                    ...hospitalAtual,
                    nome: novoNome
                };

                await updateHospital(id, objetoAtualizado);
                carregarHospitais(); // Atualiza a lista na tela
                alert("Nome atualizado com sucesso!");
            } catch (error) {
                console.error("Erro ao atualizar:", error);
                alert("Erro ao atualizar. Verifique o console.");
            }
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Tem certeza que deseja excluir este hospital?")) {
            try {
                await deleteHospital(id);

                setHospitais(hospitais.filter(h => h.id !== id));

                alert("Hospital removido com sucesso!");
            } catch (error) {
                console.error("Erro ao eliminar:", error);
                alert("Erro ao excluir. Verifique se o back-end está ligado.");
            }
        }
    };

    const prepararEdicao = (hospital) => {
        setEditandoId(hospital.id);
        setNovoHospital({
            nome: hospital.nome,
            cnpj: hospital.cnpj,
            telefone: hospital.telefone
        });
        // Opcional: faz a tela subir para o formulário
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const [editandoId, setEditandoId] = useState(null); // null significa que estamos criando um NOVO


///////////////////////////////////////////////////////////////////////////////////////////////////////////////////

    return (
        <div className="container">
            {/* Card Principal: O título muda se houver um editandoId */}
            <div className={`card ${editandoId ? 'edit-mode' : ''}`}>
                <h1>{editandoId ? '✏️ Editar Hospital' : '🏥 Cadastrar Hospital'}</h1>

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Nome do Hospital</label>
                        <input
                            name="nome"
                            placeholder="Ex: Hospital Santa Casa"
                            value={novoHospital.nome}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>CNPJ</label>
                        <input
                            name="cnpj"
                            placeholder="00.000.000/0001-00"
                            value={novoHospital.cnpj}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Telefone</label>
                        <input
                            name="telefone"
                            placeholder="(44) 99999-9999"
                            value={novoHospital.telefone}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="button-group" style={{ display: 'flex', gap: '10px' }}>
                        {/* O botão muda de cor e texto dependendo do estado */}
                        <button
                            type="submit"
                            className="btn-save"
                            style={{ backgroundColor: editandoId ? '#136c1f' : '#2f855a', flex: 1 }}
                        >
                            {editandoId ? 'Atualizar Dados' : 'Salvar Hospital'}
                        </button>

                        {/* Botão Cancelar: Só aparece se estivermos editando */}
                        {editandoId && (
                            <button
                                type="button"
                                className="btn-cancel"
                                onClick={() => {
                                    setEditandoId(null);
                                    setNovoHospital({ nome: '', cnpj: '', telefone: '' });
                                }}
                                style={{ backgroundColor: '#f60505', color: 'white', border: 'none', borderRadius: '6px', padding: '0 15px', cursor: 'pointer' }}
                            >
                                Cancelar
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* Lista de Hospitais Centralizada */}
            <div className="list-container" style={{ width: '100%', maxWidth: '600px' }}>
                <h2 style={{ color: '#fff', textAlign: 'center', marginBottom: '20px' }}>Hospitais Cadastrados</h2>
                <ul className="list">
                    {hospitais.map((h) => (
                        <li key={h.id} className="list-item">
                            <div className="info">
                                <strong>{h.nome}</strong>
                                <p style={{ margin: 0, fontSize: '0.85rem', color: '#cbd5e0' }}>CNPJ: {h.cnpj}</p>
                            </div>
                            <div className="actions">
                                {/* Botão de Editar chama a função de carregar dados no form */}
                                <button onClick={() => prepararEdicao(h)} className="btn-edit">
                                    Editar
                                </button>
                                <button onClick={() => handleDelete(h.id)} className="btn-delete">
                                    Excluir
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>

                {hospitais.length === 0 && (
                    <p style={{ color: '#fff', textAlign: 'center' }}>Nenhum hospital encontrado.</p>
                )}
            </div>
        </div>
    );

////////////////////////////////////////////////////////////////////////////////////////////////////////////////

}

export default App;