const dataBase = 'BD3-NoSQL-AtlasMongoDB';
use(dataBase);

db.createCollection('bd3-nosql-atv1');

db['bd3-nosql-atv1'].deleteMany({});

db['bd3-nosql-atv1'].insertMany([
  {
    cod_aluno: 1,
    cod_turma: 301,
    nome: "Ana Clara Souza",
    cpf: "98765432101",
    rg: "123450001",
    telefone_aluno: "11995550001",
    telefone_responsavel: "11984440001",
    email: "ana.souza@email.com",
    data_nascimento: new Date("2006-02-15")
  },
  {
    cod_aluno: 2,
    cod_turma: 301,
    nome: "Bruno Costa",
    cpf: "98765432102",
    rg: "123450002",
    telefone_aluno: "11995550002",
    telefone_responsavel: "11984440002",
    email: "bruno.costa@email.com",
    data_nascimento: new Date("2005-04-10")
  },
  {
    cod_aluno: 3,
    cod_turma: 302,
    nome: "Carolina Mendes",
    cpf: "98765432103",
    rg: "123450003",
    telefone_aluno: "11995550003",
    telefone_responsavel: "11984440003",
    email: "carolina.mendes@email.com",
    data_nascimento: new Date("2006-06-21")
  },
  {
    cod_aluno: 4,
    cod_turma: 302,
    nome: "Daniel Rocha",
    cpf: "98765432104",
    rg: "123450004",
    telefone_aluno: "11995550004",
    telefone_responsavel: "11984440004",
    email: "daniel.rocha@email.com",
    data_nascimento: new Date("2005-09-05")
  },
  {
    cod_aluno: 5,
    cod_turma: 303,
    nome: "Eduarda Lima",
    cpf: "98765432105",
    rg: "123450005",
    telefone_aluno: "11995550005",
    telefone_responsavel: "11984440005",
    email: "eduarda.lima@email.com",
    data_nascimento: new Date("2006-01-18")
  },
  {
    cod_aluno: 6,
    cod_turma: 303,
    nome: "Felipe Barros",
    cpf: "98765432106",
    rg: "123450006",
    telefone_aluno: "11995550006",
    telefone_responsavel: "11984440006",
    email: "felipe.barros@email.com",
    data_nascimento: new Date("2005-12-11")
  },
  {
    cod_aluno: 7,
    cod_turma: 304,
    nome: "Gabriela Nunes",
    cpf: "98765432107",
    rg: "123450007",
    telefone_aluno: "11995550007",
    telefone_responsavel: "11984440007",
    email: "gabriela.nunes@email.com",
    data_nascimento: new Date("2006-03-27")
  },
  {
    cod_aluno: 8,
    cod_turma: 304,
    nome: "Henrique Duarte",
    cpf: "98765432108",
    rg: "123450008",
    telefone_aluno: "11995550008",
    telefone_responsavel: "11984440008",
    email: "henrique.duarte@email.com",
    data_nascimento: new Date("2005-07-30")
  },
  {
    cod_aluno: 9,
    cod_turma: 305,
    nome: "Isabela Freitas",
    cpf: "98765432109",
    rg: "123450009",
    telefone_aluno: "11995550009",
    telefone_responsavel: "11984440009",
    email: "isabela.freitas@email.com",
    data_nascimento: new Date("2006-08-09")
  },
  {
    cod_aluno: 10,
    cod_turma: 305,
    nome: "João Pedro Alves",
    cpf: "98765432110",
    rg: "123450010",
    telefone_aluno: "11995550010",
    telefone_responsavel: "11984440010",
    email: "joao.alves@email.com",
    data_nascimento: new Date("2005-11-22")
  }
]);