const express = require("express");
const { DatabaseSync } = require("node:sqlite");

const app = express();
const PORT = process.env.PORT || 3000;

// Abre o arquivo do banco de dados
const db = new DatabaseSync("database.db");

// Cria a tabela se ainda não existir. O banco gera o ID sozinho.
db.exec(`
  CREATE TABLE IF NOT EXISTS recados (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    mensagem TEXT NOT NULL,
    criado_em TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS contador (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    total INTEGER NOT NULL DEFAULT 0
  );
  INSERT OR IGNORE INTO contador (id, total) VALUES (1, 0);
`);

app.use(express.json());
app.use(express.static("Public"));

// Lista os recados (mais novos primeiro)
app.get("/api/recados", (req, res) => {
  const recados = db
    .prepare("SELECT id, nome, mensagem, criado_em FROM recados ORDER BY id DESC")
    .all();
  res.json(recados);
});

// Cria um recado
app.post("/api/recados", (req, res) => {
  const nome = String(req.body.nome || "").trim();
  const mensagem = String(req.body.mensagem || "").trim();

  if (nome === "" || mensagem === "") {
    return res.status(400).json({ erro: "Preencha nome e mensagem." });
  }
  if (nome.length > 30 || mensagem.length > 300) {
    return res.status(400).json({ erro: "Texto muito longo." });
  }

  const resultado = db
    .prepare("INSERT INTO recados (nome, mensagem) VALUES (?, ?)")
    .run(nome, mensagem);

  res.status(201).json({ id: Number(resultado.lastInsertRowid) });
});

// Apaga um recado pelo ID
app.delete("/api/recados/:id", (req, res) => {
  db.prepare("DELETE FROM recados WHERE id = ?").run(Number(req.params.id));
  res.json({ ok: true });
});
// Incrementa o contador e retorna o total atualizado
app.post("/api/contador", (req, res) => {
  db.prepare("UPDATE contador SET total = total + 1").run();
  const total = db.prepare("SELECT total FROM contador WHERE id = 1").get();
  res.json(total);
});
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});