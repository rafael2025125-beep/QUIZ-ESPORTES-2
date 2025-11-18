// ⚽ Futebol (20 perguntas)
const perguntasFutebol = [
  { pergunta: "Quantos jogadores há em campo por time?", respostas: ["10", "11", "12", "9"], correta: 1 },
  { pergunta: "Qual país criou o futebol moderno?", respostas: ["Brasil", "Espanha", "Inglaterra", "Itália"], correta: 2 },
  { pergunta: "Qual é a duração de uma partida oficial?", respostas: ["60", "80", "90", "100"], correta: 2 },
  { pergunta: "Quem é o 'Rei do Futebol'?", respostas: ["Pelé", "Maradona", "Messi", "Cristiano Ronaldo"], correta: 0 },
  { pergunta: "O que acontece após um cartão vermelho?", respostas: ["Sai do jogo", "Pênalti", "Gol", "Nada"], correta: 0 },
  { pergunta: "Quantos árbitros ficam em campo?", respostas: ["1", "2", "3", "4"], correta: 0 },
  { pergunta: "Como é chamado o local do goleiro?", respostas: ["Área de meta", "Linha lateral", "Área de pênalti", "Centro"], correta: 2 },
  { pergunta: "Quantos tempos há em uma partida?", respostas: ["1", "2", "3", "4"], correta: 1 },
  { pergunta: "O que é impedimento?", respostas: ["Gol contra", "Falta grave", "Estar à frente da defesa antes do passe", "Bater no árbitro"], correta: 2 },
  { pergunta: "Qual é o nome do torneio mundial?", respostas: ["Copa América", "Champions League", "Copa do Mundo", "Eurocopa"], correta: 2 },
  { pergunta: "Quantos pênaltis cada time bate inicialmente?", respostas: ["3", "4", "5", "6"], correta: 2 },
  { pergunta: "Qual é o formato da bola?", respostas: ["Quadrado", "Redondo", "Oval", "Triangular"], correta: 1 },
  { pergunta: "Quantos gols valem um ponto?", respostas: ["2", "1", "3", "0.5"], correta: 1 },
  { pergunta: "Quem apita o jogo?", respostas: ["Gandula", "Técnico", "Árbitro", "Capitão"], correta: 2 },
  { pergunta: "Qual o nome do chute direto ao gol?", respostas: ["Lançamento", "Passe", "Finalização", "Cruzamento"], correta: 2 },
  { pergunta: "Quando ocorre um escanteio?", respostas: ["A bola sai na lateral", "O goleiro defende", "A bola sai pela linha de fundo após toque do defensor", "Há um gol"], correta: 2 },
  { pergunta: "O que é driblar?", respostas: ["Evitar um adversário com a bola", "Dar um carrinho", "Bater falta", "Fazer gol"], correta: 0 },
  { pergunta: "Qual é o nome do torneio nacional do Brasil?", respostas: ["Brasileirão", "Libertadores", "Sul-Americana", "Paulistão"], correta: 0 },
  { pergunta: "Qual é o nome da maior competição de clubes da Europa?", respostas: ["Champions League", "Eurocopa", "Liga Europa", "Supercopa"], correta: 0 },
  { pergunta: "Quantas substituições são permitidas (em regra geral moderna)?", respostas: ["3", "4", "5", "6"], correta: 2 },
];

// 🏐 Vôlei (20 perguntas)
const perguntasVolei = [
  { pergunta: "Quantos jogadores há em quadra?", respostas: ["5", "6", "7", "8"], correta: 1 },
  { pergunta: "Quantos toques por time?", respostas: ["2", "3", "4", "5"], correta: 1 },
  { pergunta: "Qual jogador usa uniforme diferente?", respostas: ["Líbero", "Levantador", "Ponteiro", "Central"], correta: 0 },
  { pergunta: "Quantos sets para vencer?", respostas: ["2", "3", "4", "5"], correta: 1 },
  { pergunta: "Qual o objetivo?", respostas: ["Fazer gols", "Derrubar a bola no chão adversário", "Evitar saques", "Correr"], correta: 1 },
  { pergunta: "Qual a pontuação máxima de um set?", respostas: ["21", "25", "30", "35"], correta: 1 },
  { pergunta: "Qual o nome do jogador que levanta a bola?", respostas: ["Central", "Líbero", "Levantador", "Ponteiro"], correta: 2 },
  { pergunta: "O saque deve ser feito de onde?", respostas: ["Linha lateral", "Linha de fundo", "Centro", "Frente da quadra"], correta: 1 },
  { pergunta: "Quando ocorre rodízio?", respostas: ["A cada ponto", "A cada saque", "A cada erro", "A cada 10 pontos"], correta: 1 },
  { pergunta: "Qual é o país de origem do vôlei?", respostas: ["EUA", "Brasil", "Japão", "França"], correta: 0 },
  // ... (adicione +10 perguntas semelhantes)
];

// 🏀 Basquete (20 perguntas)
const perguntasBasquete = [
  { pergunta: "Quantos jogadores por equipe em quadra?", respostas: ["4", "5", "6", "7"], correta: 1 },
  { pergunta: "Quantos pontos vale um arremesso de fora do garrafão?", respostas: ["1", "2", "3", "4"], correta: 2 },
  { pergunta: "Qual país criou o basquete?", respostas: ["EUA", "Canadá", "Brasil", "França"], correta: 1 },
  { pergunta: "Qual é o tempo de posse de bola?", respostas: ["10s", "24s", "30s", "40s"], correta: 1 },
  { pergunta: "Qual é a liga mais famosa do mundo?", respostas: ["FIFA", "NBA", "FIBA", "NFL"], correta: 1 },
  // ... (adicione mais 15 perguntas)
];

// 🤾 Handebol (20 perguntas)
const perguntasHandebol = [
  { pergunta: "Quantos jogadores há em quadra (incluindo goleiro)?", respostas: ["6", "7", "8", "9"], correta: 1 },
  { pergunta: "Qual o objetivo do handebol?", respostas: ["Marcar gols", "Fazer cestas", "Derrubar bolas", "Evitar passes"], correta: 0 },
  { pergunta: "Qual o tempo total de uma partida?", respostas: ["40", "50", "60", "70"], correta: 2 },
  { pergunta: "O que o goleiro pode fazer que os outros não podem?", respostas: ["Sair da área", "Tocar na bola com o pé", "Segurar a bola com as mãos dentro da área", "Chutar ao gol"], correta: 2 },
  { pergunta: "Quantos passos o jogador pode dar com a bola sem quicá-la?", respostas: ["1", "2", "3", "4"], correta: 2 },
  // ... (adicione +15 perguntas)
];
