const db = require('../database/db');

class OcorrenciaController {
  // Listar Todos
  static listarTodos(req, res) {
    // #swagger.tags = ['Ocorrencias']
  // #swagger.summary = 'Lista todos os Ocorrencia cadastrados'
    db.all("SELECT * FROM Ocorrencia", [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

  // Listar por ID
  static listarPorId(req, res) {
    const { id } = req.params;
    db.get("SELECT * FROM Ocorrencia WHERE id = ?", [id], (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ erro: "Ocorrencia não encontrada." });
      return res.status(200).json(row);
    });
  }

  // Salvar Nova Ocorrencia

  static salvar(req, res) {
    const { estudante_id, professor_id, tipo, descricao, dataOcorrencia, gravidade } = req.body;
    if (!estudante_id || !professor_id || !tipo || !descricao || !dataOcorrencia) {
      return res.status(400).json({ erro: "Todos os campos são obrigatórios." });
    }

    const sql = `INSERT INTO Ocorrencia (estudante_id, professor_id, tipo, descricao, dataOcorrencia, gravidade) VALUES (?, ?, ?, ?, ?, ?)`;
    db.run(sql, [estudante_id, professor_id, tipo, descricao, dataOcorrencia, gravidade], function(err) {
      if (err) return res.status(500).json({ erro: err.message });

      // this.lastID retorna o ID gerado pelo banco
      return res.status(201).json({
        id: this.lastID,
        estudante_id,
        professor_id,
        tipo,
        descricao,
        dataOcorrencia,
        gravidade
      });
    });
  }

  // Editar Ocorrencia
  static editar(req, res) {
    const { id } = req.params;
    const { estudante_id, professor_id, tipo, descricao, dataOcorrencia, gravidade } = req.body;

    const sql = `UPDATE Ocorrencia SET estudante_id = ?, professor_id = ?, tipo = ?, descricao = ?, dataOcorrencia = ?, gravidade = ? WHERE id = ?`;
    db.run(sql, [estudante_id, professor_id, tipo, descricao, dataOcorrencia, gravidade, id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Ocorrencia não encontrada." });
      return res.status(200).json({ id, estudante_id, professor_id, tipo, descricao, dataOcorrencia, gravidade });
    });
  }

  // Deletar Ocorrencia
  static deletar(req, res) {
    const { id } = req.params;
    db.run("DELETE FROM Ocorrencia WHERE id = ?", [id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Ocorrencia não encontrada." });
      return res.status(200).json({ mensagem: "Ocorrencia removida com sucesso!" });
    });
  }
}
module.exports = OcorrenciaController;