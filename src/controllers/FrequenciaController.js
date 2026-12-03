const db = require('../database/db');

class FrequenciaController {
  // Listar Todos
  static listarTodos(req, res) {
    // #swagger.tags = ['Frequências']
  // #swagger.summary = 'Lista todas as frequências cadastradas'
    db.all("SELECT * FROM frequencias", [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

  // Listar por ID
  static listarPorId(req, res) {
    const { id } = req.params;
    db.get("SELECT * FROM frequencias WHERE id = ?", [id], (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ erro: "Frequência não encontrada." });
      return res.status(200).json(row);
    });
  }

  // Salvar Nova Frequência

  static salvar(req, res) {
    const { id, matricula_id, turma_id, dataAula, presente } = req.body;
    if (!matricula_id || !turma_id || !dataAula) {
      return res.status(400).json({ erro: "ID da matrícula, ID da turma e data da aula são obrigatórios." });
    }

    const sql = `INSERT INTO frequencias (matricula_id, turma_id, dataAula, presente) VALUES (?, ?, ?, ?)`;
    db.run(sql, [matricula_id, turma_id, dataAula, presente], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (presente !== 0 && presente !== 1) {
        return res.status(400).json({ erro: "O campo 'presente' deve ser 0 ou 1." });
      }


      // this.lastID retorna o ID gerado pelo banco
      return res.status(201).json({
        id: this.lastID,
        matricula_id,
        turma_id,
        dataAula,
        presente
      });
    });
  }
  
  // Editar  Frequência
  static editar(req, res) {
    const { id } = req.params;
    const { matricula_id, turma_id, dataAula, presente } = req.body;

    const sql = `UPDATE frequencias SET matricula_id = ?, turma_id = ?, dataAula = ?, presente = ? WHERE id = ?`;
    db.run(sql, [matricula_id, turma_id, dataAula, presente, id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Frequência não encontrada." });
      return res.status(200).json({ id, matricula_id, turma_id, dataAula, presente });
      if (valor < 0 || valor > 10) {
        return res.status(400).json({ erro: "A nota deve estar entre 0.0 e 10.0." });
      }

    });
  }

  // Deletar Frequência
  static deletar(req, res) {
    const { id } = req.params;
    db.run("DELETE FROM frequencias WHERE id = ?", [id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Frequência não encontrada." });
      return res.status(200).json({ mensagem: "Frequência removida com sucesso!" });
    });
  }
}
module.exports = FrequenciaController;