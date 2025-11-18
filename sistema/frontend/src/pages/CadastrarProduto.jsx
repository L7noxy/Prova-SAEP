import React from 'react'
import { useState } from 'react'
import './CadastrarProduto.css'

export default function CadastrarProduto() {
    const [q, setQ] = useState('');

    const validarProdutoForm = () => {
        const { nome, quantidade, estoque_minimo } = produtoForm;
        if (!notEmpty(nome)) return "Informe o nome do produto.";
        if (toInt(quantidade) < 0) return "Quantidade não pode ser negativa.";
        if (toInt(estoque_minimo) < 0) return "Estoque mínimo não pode ser negativo.";
        return null;
    };

    const limparProdutoForm = () => {
        setProdutoForm(emptyProduto);
        setEditandoId(null);
    };

    const criarProduto = async () => {
        const msg = validarProdutoForm();
        if (msg) return alert(msg);
        try {
            await API.post("/produtos", {
                nome: produtoForm.nome.trim(),
                quantidade: toInt(produtoForm.quantidade),
                estoque_minimo: toInt(produtoForm.estoque_minimo),
            });
            await carregarProdutos();
            limparProdutoForm();
        } catch (e) {
            alert(e?.response?.data?.error || "Erro ao criar produto");
        }
    };
    return (
        <div className='cadastrar-produto-container'>
            <form className='form-produto' action="" onSubmit={criarProduto}>
                <label htmlFor="">Cadastrar o seu Martelo</label>
                <input type="text" placeholder="Nome do Produto" />
                <input type="number" placeholder="Quantidade" />
                <input type="number" placeholder="Estoque Mínimo" />
                <button type="submit">Cadastrar</button>
            </form>
        </div>
    )
}
