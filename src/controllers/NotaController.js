const db = require('../database/db');

class NotaController {
  // Listar Todos
  static listarTodos(req, res) {
    // #swagger.tags = ['Notas']
  // #swagger.summary = 'Lista todas as notas cadastradas'
    db.all("SELECT * FROM notas", [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

  // Listar por ID
  static listarPorId(req, res) {
    const { id } = req.params;
    db.get("SELECT * FROM notas WHERE id = ?", [id], (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ erro: "Nota não encontrada." });
      return res.status(200).json(row);
    });
  }

  // Salvar Nova Nota

  static salvar(req, res) {
    const { id, matricula_id, nota, disciplina_id, valor, tipoAvaliacao, dataLancamento } = req.body;
    if (!matricula_id || !nota || !disciplina_id) {
      return res.status(400).json({ erro: "ID da matrícula, nota e ID da disciplina são obrigatórios." });
    }

    const sql = `INSERT INTO notas (matricula_id, nota, disciplina_id, valor, tipoAvaliacao, dataLancamento) VALUES (?, ?, ?, ?, ?, ?)`;
    db.run(sql, [matricula_id, nota, disciplina_id, valor, tipoAvaliacao, dataLancamento], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (valor < 0 || valor > 10) {
        return res.status(400).json({ erro: "A nota deve estar entre 0.0 e 10.0." });
      }


      // this.lastID retorna o ID gerado pelo banco
      return res.status(201).json({
        id: this.lastID,
        matricula_id,
        nota,
        disciplina_id,
        valor,
        tipoAvaliacao,
        dataLancamento
      });
    });
  }

  // Editar  Nota
  static editar(req, res) {
    const { id } = req.params;
    const { matricula_id, nota, disciplina_id, valor, tipoAvaliacao, dataLancamento } = req.body;

    const sql = `UPDATE notas SET matricula_id = ?, nota = ?, disciplina_id = ?, valor = ?, tipoAvaliacao = ?, dataLancamento = ? WHERE id = ?`;
    db.run(sql, [matricula_id, nota, disciplina_id, valor, tipoAvaliacao, dataLancamento, id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Nota não encontrada." });
      return res.status(200).json({ id, matricula_id, nota, disciplina_id, valor, tipoAvaliacao, dataLancamento });
      if (valor < 0 || valor > 10) {
        return res.status(400).json({ erro: "A nota deve estar entre 0.0 e 10.0." });
      }

    });
  }

  // Deletar Nota
  static deletar(req, res) {
    const { id } = req.params;
    db.run("DELETE FROM notas WHERE id = ?", [id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Nota não encontrada." });
      return res.status(200).json({ mensagem: "Nota removida com sucesso!" });
    });
  }
}
module.exports = NotaController;