import express from 'express';
import pkg from 'pg';
const { Client } = pkg;

const app = express();
app.use(express.json());
app.use(express.static('public'));

function criarCliente() {
    return new Client({
        host:     'localhost',
        port:     5432,
        user:     'postgres',
        password: 'root',
        database: 'filmes_db'
    });
}
app.get('/status', (req, res) => {
    res.json({ status: 'ok', sistema: 'filmes API' });
});

app.get('/api/status', (req, res) => {
    res.json({ status: 'online' });
});

app.get('/api/saude', (req, res) => {
    res.json({
        status: 'ok',
        dataHora: new Date().toISOString()
    });
});

// Qualquer rota não cadastrada
app.use((req, res) => {
    res.status(404).json({
        erro: 'Rota não encontrada'
    });
});

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});

criarCliente();