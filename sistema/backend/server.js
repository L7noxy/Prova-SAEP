const express = require("express");
const cors = require("cors");
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 3000

const pool = new Pool({
    user: 'postgrSQL',
    host: 'localhost',
    database: 'saep_db',
    password: 'senai',
    port: 5432,
});

const ok = (res, data) => res.json(data);
const fail = (res, err, code = 500) => {
    console.error(err);
    res.status(code).json({ error: typeof err === 'string' ? err : 'Erro interno' });
};


// rotas de usuarios
app.post('/usuarios', async (req, res) => {
    const { nome, email, senha } = req.body || {};
    if (!nome || !email || !senha) return fail(res, 'Campos obrigatórios: nome, email, senha', 400);
    try {
        const q = `
      INSERT INTO usuarios (nome, email, senha)
      VALUES ($1,$2,$3)
      RETURNING id, nome, email
    `;
        const r = await pool.query(q, [nome, email, senha]);
        ok(res, r.rows[0]);
    } catch (e) {
        if (String(e?.message).includes('unique')) return fail(res, 'E-mail já cadastrado', 409);
        fail(res, e);
    }
});

app.post('/auth/login', async (req, res) => {
    const { email, senha } = req.body || {};
    if (!email || !senha) return fail(res, 'Informe email e senha', 400);
    try {
        const r = await pool.query(
            'SELECT id, nome, email FROM usuarios WHERE email=$1 AND senha=$2',
            [email, senha]
        );
        if (r.rows.length === 0) return fail(res, 'Credenciais inválidas', 401);
        ok(res, r.rows[0]);
    } catch (e) { fail(res, e); }
});

// rotas de produtos
app.post('/produtos', async (req, res) => {
    const { nome, quantidade, estoque_minimo } = req.body || {};
    if (!nome || quantidade == null || estoque_minimo == null) {
        return fail(res, 'Campos obrigatórios: nome, quantidade, estoque_minimo', 400);
    }
    try {
        const q = `
        INSERT INTO produtos (nome, quantidade, estoque_minimo)
        VALUES ($1,$2,$3)
        RETURNING id, nome, quantidade, estoque_minimo
        `;
        const r = await pool.query(q, [nome, quantidade, estoque_minimo]);
        ok(res, r.rows[0]);
    } catch (e) { fail(res, e); }
});

app.get('/produtos', async (req, res) => {
    try {
        const r = await pool.query('SELECT id, nome, quantidade, estoque_minimo FROM produtos ORDER BY id DESC');
        ok(res, r.rows);
    } catch (e) { fail(res, e); }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`)
});

module.exports = app;
