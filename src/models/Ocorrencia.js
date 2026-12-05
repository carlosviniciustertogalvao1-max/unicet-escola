class Ocorrencia {
  constructor(id, estudante_id, professor_id, tipo, descricao, dataOcorrencia, gravidade) {
    this.id = id;
    this.estudante_id = estudante_id;
    this.professor_id = professor_id;
    this.tipo = tipo;
    this.descricao = descricao;
    this.dataOcorrencia = dataOcorrencia;
    this.gravidade = gravidade;
  }
}

module.exports = Ocorrencia;