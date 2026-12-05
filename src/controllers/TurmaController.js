const db = require('../database/db');

class TurmaController {
  // Listar Todos
  static listarTodos(req, res) {
    // #swagger.tags = ['Turmas']
  // #swagger.summary = 'Lista todas as turmas cadastradas'
    db.all("SELECT * FROM turmas", [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

  // Listar por ID
  static listarPorId(req, res) {
    const { id } = req.params;
    db.get("SELECT * FROM turmas WHERE id = ?", [id], (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ erro: "Turma não encontrada." });
      return res.status(200).json(row);
    });
  }

  // Salvar Nova Turma

  static salvar(req, res) {
    const { codigoTurma, semestre, horario, disciplina_id, professor_id } = req.body;
    if (!codigoTurma || !semestre || !horario) {
      return res.status(400).json({ erro: "Código da turma, semestre e horário são obrigatórios." });
    }

    const sql = `INSERT INTO turmas (codigoTurma, semestre, horario, disciplina_id, professor_id) VALUES (?, ?, ?, ?, ?)`;
    db.run(sql, [codigoTurma, semestre, horario, disciplina_id, professor_id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });

      // this.lastID retorna o ID gerado pelo banco
      return res.status(201).json({
        id: this.lastID,
        codigoTurma,
        semestre,
        horario,
        disciplina_id,
        professor_id
      });
    });
  }

  // Editar  Turma
  static editar(req, res) {
    const { id } = req.params;
    const { codigoTurma, semestre, horario, disciplina_id, professor_id } = req.body;

    const sql = `UPDATE turmas SET codigoTurma = ?, semestre = ?, horario = ?, disciplina_id = ?, professor_id = ? WHERE id = ?`;
    db.run(sql, [codigoTurma, semestre, horario, disciplina_id, professor_id, id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Turma não encontrada." });
      return res.status(200).json({ id, codigoTurma, semestre, horario, disciplina_id, professor_id });
    });
  }

  // Deletar Turma
  static deletar(req, res) {
    const { id } = req.params;
    db.run("DELETE FROM turmas WHERE id = ?", [id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Turma não encontrada." });
      return res.status(200).json({ mensagem: "Turma removida com sucesso!" });
    });
  }
}
module.exports = TurmaController;