import { useMemo, useState } from 'react';
import { extraActivityMaterials } from '@/lib/activity-materials-expansion';
import '@/lib/activity-materials-meeting-expansion';
import '@/lib/activity-materials-meeting-expansion-2';
import '@/lib/activity-materials-meeting-expansion-3';
import '@/lib/activity-materials-meeting-expansion-4';
import '@/lib/activity-materials-meeting-expansion-5';
import '@/lib/activity-materials-meeting-expansion-6';
import '@/lib/activity-materials-meeting-expansion-7';
import '@/lib/activity-materials-meeting-expansion-8';
import '@/lib/activity-materials-meeting-expansion-9';
import '@/lib/activity-materials-meeting-expansion-10';
import '@/lib/activity-materials-meeting-expansion-11';
import { BookOpen, Brain, Copy, Lightbulb, MessageCircle, Mic, Puzzle, Search, Shuffle, Sparkles, Theater, Users, Calculator, Quote } from 'lucide-react';
import { MeetingBuilder } from '@/components/app/meeting-builder';

type ActivityInput = {
  id: string;
  category: string;
  title: string;
  summary: string;
  objective: string;
  materials: string;
  free: string;
  steps: string[];
  people?: string;
  duration?: string;
};

type PackKey = 'tongueTwisters' | 'questions' | 'actions' | 'storyStarts' | 'faithPrompts' | 'riddles' | 'wordGames' | 'memoryChallenges' | 'logicPuzzles' | 'sentenceChallenges' | 'teamChallenges' | 'biblicalQuiz' | 'creativePrompts' | 'integrationPrompts' | 'drawingChallenges' | 'cooperationChallenges' | 'reflectionPrompts' | 'bibleDiscovery' | 'eventChallenges';

export const packs: Record<PackKey, { title: string; description: string; items: string[] }> = {
  tongueTwisters: {
    title: 'Trava-línguas',
    description: 'Leia devagar primeiro. Depois aumente o ritmo sem perder a clareza.',
    items: [
      'O rato roeu a roupa roxa do rei Roberto.',
      'Três pratos de trigo para três tigres tristes.',
      'A aranha arranha a jarra e a jarra arranha a aranha.',
      'O peito do pé de Pedro é preto.',
      'Farofa feita com muita farinha fofa faz uma fofoca.',
      'O sabiá não sabia que o sábio sabia assobiar.',
      'Num ninho de mafagafos há sete mafagafinhos.',
      'A chave do chefe Chaves está no chaveiro do chaveiro.',
      'O doce perguntou ao doce qual era o doce mais doce.',
      'Bagre branco, branco bagre; brava brisa sopra breve.',
      'Pinga a pipa, pia o pinto; quanto mais a pipa pinga, mais o pinto pia.',
      'A vaca malhada foi molhada por outra vaca molhada e malhada.',
      'O padre pouca capa tem, porque pouca capa compra.',
      'Casa suja, chão sujo; chão sujo, casa suja.',
      'Teto sujo, chão sujo; chão sujo, teto sujo.',
      'A fita foi feita por Fátima com fita fina e firme.',
      'Pedro pregou um prego preto na porta principal.',
      'O vento veloz virou vinte velas verdes.',
      'Luzia lustrava lustres lustrosos no lustreiro.',
      'O pinguim pingou pinguinhos no pinguinho do pingue-pongue.',
      'Se a liga me ligasse, eu também ligaria a liga.',
      'O doce de batata-doce é doce e bem docinho.',
      'Quatro quadros quadrados, quatro cantos bem cortados.',
      'A blusa azul da Bruna balança na brisa.',
      'O grilo gritou grosso quando o grupo gargalhou.',
      'O cachorro de Chico chacoalha a chocalheira.',
      'A zebra ziguezagueia sem sair da zona azul.',
      'Tanta tinta tinge tanto tecido torto.',
      'O mestre mandou misturar muitas massas macias.',
      'Breno brinca com blocos brancos bem brilhantes.',
      "Cinco cisnes cinzentos cercam cinco sacos de sementes.",
      "Bruna brinca com broches brilhantes perto da biblioteca.",
      "Quatro quadros quadrados guardam quarenta quadradinhos.",
      "Pedro prega pregos pequenos perto da porta principal.",
      "A fita fina ficou firme na fivela da Fernanda.",
      "Seis sapos saltam sobre seis sapatos secos.",
      "Rita risca o risco reto e refaz o risco redondo.",
      "O doceiro disse que o doce estava docemente doce."
    ]
  },
  questions: {
    title: 'Perguntas rápidas',
    description: 'Use para iniciar conversas, formar duplas ou preencher uma roda.',
    items: [
      'Qual talento você gostaria de aprender?',
      'Que música combina com um dia feliz?',
      'Se pudesse conhecer uma cidade, qual escolheria?',
      'Qual pequena gentileza melhora seu dia?',
      'Que comida você sabe preparar ou gostaria de aprender?',
      'Qual foi uma descoberta interessante da sua semana?',
      'Você prefere planejar tudo ou improvisar? Por quê?',
      'Qual livro, filme ou história você recomendaria para a família?',
      'Que habilidade ajuda muito em um trabalho em equipe?',
      'Qual brincadeira marcou sua infância?',
      'Se pudesse criar uma nova tradição para o grupo, qual seria?',
      'Qual lugar da natureza você gostaria de visitar?',
      'O que faz alguém ser um bom amigo?',
      'Qual assunto você consegue conversar por muito tempo?',
      'Que conselho simples você daria ao seu eu de um ano atrás?',
      'Qual atividade você gostaria de fazer em grupo?',
      'O que significa acolher bem alguém que está chegando?',
      'Qual personagem de uma história você gostaria de conhecer?',
      'Qual foi uma coisa nova que você tentou recentemente?',
      'O que ajuda você a manter a calma em um dia corrido?',
      'Que qualidade você admira em alguém?',
      'Qual objeto cotidiano seria útil numa ilha imaginária?',
      'Se o grupo tivesse um lema, qual poderia ser?',
      'Qual pequeno objetivo você quer cumprir nesta semana?',
      'O que você gostaria que as pessoas soubessem sobre seu hobby?',
      'Qual é uma forma simples de ajudar alguém hoje?',
      'Que tema você gostaria de aprender em um próximo encontro?',
      'Qual foi uma situação engraçada e leve que você viveu?',
      'O que faz uma equipe funcionar bem?',
      'Que palavra positiva você oferece ao grupo hoje?',
      "Qual pequeno gesto melhora o dia de alguém?",
      "Que habilidade gostaria de aprender em uma tarde?",
      "Que lugar da sua cidade gostaria de conhecer melhor?",
      "Que qualidade torna uma equipe mais unida?",
      "Como você explicaria respeito em uma frase?",
      "Que atividade gratuita seria legal fazer em grupo?",
      "Que atitude demonstra responsabilidade?",
      "Que tema gostaria de aprender no próximo encontro?"
    ]
  },
  actions: {
    title: 'Mímicas e ações',
    description: 'Recorte ou leia uma ação em segredo para quem vai representar.',
    items: [
      'Tentar abrir um guarda-chuva com vento forte.',
      'Procurar uma chave que está no próprio bolso.',
      'Preparar um bolo imaginário.',
      'Caminhar como se estivesse na areia fofa.',
      'Tentar montar uma barraca de acampamento.',
      'Regar uma planta muito pequena.',
      'Ser um maestro conduzindo uma orquestra.',
      'Pescar um peixe muito grande.',
      'Andar como um robô sem bateria.',
      'Tentar equilibrar três livros.',
      'Ser um jogador comemorando um gol.',
      'Procurar os óculos que estão na cabeça.',
      'Fazer uma mala para uma viagem surpresa.',
      'Tentar espantar uma borboleta sem assustá-la.',
      'Dançar como se o chão fosse feito de nuvens.',
      'Ser um cozinheiro provando uma sopa quente.',
      'Subir uma montanha imaginária.',
      'Tentar falar ao telefone com sinal fraco.',
      'Ser um fotógrafo registrando um passarinho.',
      'Remar em um barco imaginário.',
      'Fazer uma estátua que representa alegria.',
      'Tentar alcançar uma estrela bem distante.',
      'Lavar uma janela muito alta.',
      'Ser um locutor anunciando uma grande novidade.',
      'Andar como um pinguim atravessando o gelo.',
      'Montar um quebra-cabeça invisível.',
      'Tentar carregar uma caixa muito leve como se fosse pesada.',
      'Ser um jardineiro plantando uma semente.',
      'Comemorar quando encontra algo perdido.',
      'Imitar uma máquina que está começando a funcionar.',
      "Represente alguém tentando montar um móvel seguindo instruções confusas.",
      "Faça mímica de um maestro conduzindo uma orquestra imaginária.",
      "Represente alguém procurando um objeto que está bem à vista.",
      "Mostre por gestos uma profissão e deixe o grupo adivinhar.",
      "Represente uma chuva começando e depois virando um dia ensolarado.",
      "Faça mímica de uma pessoa preparando uma receita imaginária.",
      "Mostre um esporte sem usar objetos nem falar.",
      "Imite um robô aprendendo a cumprimentar as pessoas."
    ]
  },
  storyStarts: {
    title: 'Começos de histórias',
    description: 'Cada pessoa acrescenta uma frase ou continua a narrativa.',
    items: [
      'Na entrada do salão havia uma caixa com um bilhete: “Abra somente quando todos chegarem”…',
      'O grupo recebeu um mapa que mostrava um lugar que não existia na cidade…',
      'Durante o encontro, uma mensagem anônima apareceu no quadro…',
      'Uma pessoa encontrou uma chave dourada embaixo de uma cadeira…',
      'O ônibus parou e o motorista anunciou uma surpresa…',
      'Naquela manhã, todas as pessoas acordaram com a mesma pergunta…',
      'Um envelope chegou com uma lista de pequenas missões para a equipe…',
      'A biblioteca estava fechada, mas uma luz continuava acesa lá dentro…',
      'O relógio parou exatamente quando alguém teve uma grande ideia…',
      'Uma árvore no caminho tinha fitas coloridas e uma frase escrita…',
      'A equipe precisava organizar um evento usando apenas objetos reutilizados…',
      'Um visitante chegou com uma história que ninguém esperava ouvir…',
      'O grupo encontrou uma fotografia antiga sem data nem legenda…',
      'Uma chuva inesperada mudou todos os planos daquele dia…',
      'A cidade organizou um desafio para descobrir o melhor gesto de gentileza…',
      'Uma pequena semente foi entregue com a missão de cuidar dela por um mês…',
      'O elevador abriu em um andar que não aparecia no painel…',
      'No mural surgiu uma pergunta: “O que podemos construir juntos?”…',
      'Uma equipe recebeu três pistas e precisava descobrir uma palavra…',
      'Quando a música parou, todos perceberam que faltava uma peça do jogo…',
      "A equipe encontrou uma caixa com a frase: 'Use somente se todos colaborarem'…",
      "Uma pequena cidade decidiu criar um dia dedicado a agradecer…",
      "Três amigos encontraram um mapa sem nomes…",
      "O novo participante chegou trazendo uma pergunta inesperada…",
      "Uma biblioteca precisava de voluntários para uma missão especial…",
      "Um mural apareceu na praça com espaço para uma mensagem de cada pessoa…",
      "A equipe recebeu um desafio: resolver um problema usando apenas ideias simples…",
      "Um grupo decidiu organizar um encontro em que ninguém ficaria de fora…"
    ]
  },
  faithPrompts: {
    title: 'Reflexão e fé',
    description: 'Perguntas abertas para conversar com respeito e sem pressionar ninguém.',
    items: [
      'Que atitude de Jesus mais inspira você a cuidar das pessoas?',
      'Como podemos praticar a gentileza durante a semana?',
      'O que significa ouvir alguém com atenção?',
      'Qual ensinamento bíblico pode orientar uma decisão cotidiana?',
      'Como o grupo pode acolher melhor quem participa pela primeira vez?',
      'Que diferença existe entre ajudar e fazer algo no lugar da outra pessoa?',
      'Como demonstrar esperança sem ignorar as dificuldades?',
      'Que pequena atitude de serviço podemos realizar juntos?',
      'O que uma passagem bíblica ensina sobre amizade e cuidado?',
      'Como podemos discordar com respeito?',
      'Que hábito simples pode ajudar a reservar um tempo para a fé?',
      'Como transformar uma boa intenção em uma ação possível?',
      'O que significa encorajar sem comparar pessoas?',
      'Que personagem bíblico você gostaria de conhecer melhor e por quê?',
      'Como podemos lembrar de pessoas que precisam de apoio sem expor suas histórias?',
      'Que valor queremos que esteja presente em nossos encontros?',
      'Como a gratidão pode aparecer em atitudes práticas?',
      'O que podemos aprender com o trabalho em equipe nas histórias bíblicas?',
      'Como receber alguém novo sem pressionar sua participação?',
      'Qual versículo você gostaria de estudar com mais calma?',
      "Que atitude de Jesus você pode praticar em uma situação cotidiana?",
      "Leia Mateus 5:14–16. Como uma boa atitude pode inspirar outras pessoas?",
      "Que diferença existe entre conhecer um ensinamento e praticá-lo?",
      "Qual passagem bíblica ajuda a lembrar da paciência?",
      "Como demonstrar fé por meio de cuidado e respeito?",
      "Leia Colossenses 3:12–14. Quais atitudes o texto recomenda?",
      "Que aprendizado espiritual gostaria de transformar em hábito?",
      "Leia Romanos 12:10–18. Escolha uma orientação prática para a semana."
    ]
  },
  riddles: {
    title: 'Charadas e adivinhas',
    description: 'Leia a pista, dê tempo para pensar e revele a resposta depois.',
    items: [
      'O que é, o que é: quanto mais se tira, maior fica? Resposta: um buraco.',
      'O que é, o que é: tem dentes, mas não morde? Resposta: o pente.',
      'O que é, o que é: cai em pé e corre deitado? Resposta: a chuva.',
      'O que é, o que é: tem cidades, mas não casas; rios, mas não água? Resposta: o mapa.',
      'O que é, o que é: tem folhas, mas não é árvore? Resposta: o livro.',
      'O que é, o que é: está sempre a caminho, mas nunca chega? Resposta: o amanhã.',
      'O que é, o que é: quanto mais seca, mais molhada fica? Resposta: a toalha.',
      'O que é, o que é: tem pescoço, mas não tem cabeça? Resposta: a garrafa.',
      'O que é, o que é: pode ser quebrado sem ser tocado? Resposta: uma promessa.',
      'O que é, o que é: tem mãos, mas não pode bater palmas? Resposta: o relógio.',
      'O que é, o que é: sobe quando a chuva desce? Resposta: o guarda-chuva.',
      'O que é, o que é: tem olho, mas não enxerga? Resposta: a agulha.',
      'O que é, o que é: viaja o mundo sem sair do canto? Resposta: o selo.',
      'O que é, o que é: fica cheio durante o dia e vazio à noite? Resposta: o sapato.',
      'O que é, o que é: tem muitas teclas, mas não abre portas? Resposta: o teclado.',
      'O que é, o que é: é seu, mas outras pessoas usam mais que você? Resposta: seu nome.',
      'O que é, o que é: quanto mais cresce, menos se vê? Resposta: a escuridão.',
      'O que é, o que é: tem cabeça e tem dente, mas não é gente? Resposta: o alho.',
      'O que é, o que é: pode encher uma sala sem ocupar espaço? Resposta: a luz.',
      'O que é, o que é: tem anel, mas não tem dedo? Resposta: o telefone.',
      'O que é, o que é: nasce grande e morre pequeno? Resposta: o lápis.',
      'O que é, o que é: está no meio do ovo? Resposta: a letra V.',
      'O que é, o que é: anda com os pés na cabeça? Resposta: o piolho.',
      'O que é, o que é: tem quatro pernas, mas não caminha? Resposta: a mesa.',
      'O que é, o que é: pode ser contado, mas não é número? Resposta: uma história.',
      "O que tem páginas, guarda histórias e não fala? (Um livro.)",
      "Quanto mais se compartilha, mais pode crescer. O que é? (Conhecimento.)",
      "Tem cidades sem casas e rios sem água. O que é? (Um mapa.)",
      "Tem muitas teclas, mas não abre fechaduras. O que é? (Um teclado.)",
      "Tem ponteiros, mas não costura. O que é? (Um relógio.)",
      "É dado sem sair das mãos e pode ajudar alguém. O que é? (Um conselho.)",
      "Pode ser aberta ou fechada e ajuda a encontrar respostas. O que é? (Uma pergunta.)",
      "Quanto mais se pratica, melhor pode ficar. O que é? (Uma habilidade.)"
    ]
  },
  wordGames: {
    title: 'Jogos com palavras',
    description: 'Desafios orais que funcionam sem papel, cartões ou objetos.',
    items: [
      'Categoria relâmpago: diga nomes de frutas em sequência, sem repetir.',
      'Letra inicial: cada pessoa fala um animal que comece com a letra M.',
      'Rima coletiva: encontre palavras que rimem com coração.',
      'Palavra proibida: conversem por um minuto sem dizer “sim” nem “não”.',
      'Alfabeto de profissões: cite uma profissão para cada letra possível.',
      'Uma palavra, três pistas: descreva “bicicleta” sem dizer bicicleta, roda ou pedal.',
      'Contrário rápido: alguém diz “alto” e o grupo responde com o antônimo.',
      'Última sílaba: a próxima palavra começa com a sílaba final da anterior.',
      'Soletrando em equipe: escolham uma palavra comum e soletram juntos, letra por letra.',
      'Palavra gigante: formem o maior número de palavras menores usando “amizade”.',
      'Sem repetir a letra: descreva um dia ensolarado sem usar a letra A.',
      'Roda das cores: cada pessoa fala uma coisa que tenha a cor escolhida.',
      'Associação: diga uma palavra ligada a “escola”; a próxima liga à palavra anterior.',
      'Três pistas: descreva um objeto da sala usando exatamente três pistas.',
      'Palavra escondida: encontre uma palavra menor dentro de “borboleta”.',
      'Começa e termina: fale uma palavra que comece com P e termine com O.',
      'Categoria impossível: citem coisas que cabem no bolso, sem repetir.',
      'Frase encadeada: cada pessoa acrescenta uma palavra para criar uma frase coletiva.',
      'Sem falar o nome: descreva um alimento sem mencionar sua cor ou sabor.',
      'Rima em duplas: encontrem cinco palavras que rimem com janela.',
      'Dicionário inventado: criem um significado divertido e respeitoso para uma palavra inventada.',
      'Palavra ao contrário: soletrem “SOL” de trás para frente.',
      'Batalha de sinônimos: encontrem formas diferentes de dizer “feliz”.',
      'História com restrição: contem uma história usando apenas frases de até cinco palavras.',
      'Detetive de letras: encontrem três palavras do ambiente que tenham a letra R.',
      "Forme palavras com as letras de AMIZADE.",
      "Encontre três palavras que rimem com coração.",
      "Crie uma frase em que todas as palavras comecem com P.",
      "Encontre palavras escondidas dentro de COMPANHEIRISMO.",
      "Fale uma palavra que comece com a última sílaba da palavra anterior.",
      "Crie uma sequência de cinco palavras ligadas à cooperação.",
      "Transforme CUIDADO em uma frase usando cada letra como inicial.",
      "Encontre quatro palavras que tenham significados opostos em pares."
    ]
  },
  memoryChallenges: {
    title: 'Memória e observação',
    description: 'Pequenos desafios de atenção, com versões sem objetos.',
    items: [
      'Memória da roda: cada pessoa diz seu nome e uma fruta; a seguinte repete os anteriores e acrescenta a sua.',
      'Olhar atento: observem a sala por vinte segundos e depois citem cinco objetos que lembram.',
      'Sequência de palmas: o líder faz um ritmo curto e o grupo repete; acrescente uma batida a cada rodada.',
      'Lista crescente: digam itens necessários para um passeio, repetindo a lista inteira antes de acrescentar um.',
      'Detalhe escondido: o líder muda um detalhe simples na própria postura; o grupo tenta perceber.',
      'Memória de categorias: cada participante cita um animal já mencionado e acrescenta outro sem repetir.',
      'Ordem dos nomes: após uma rodada de apresentações, tentem repetir os nomes na ordem em que foram ditos.',
      'Eco de palavras: repitam uma sequência de quatro palavras e aumentem uma palavra por rodada.',
      'Observação silenciosa: olhem para a roda e depois digam quantas pessoas estão usando uma cor escolhida, sem apontar ninguém.',
      'Ritmo espelhado: uma pessoa cria três gestos simples e a dupla repete na mesma ordem.',
      'Objeto imaginário: passem um objeto invisível; cada pessoa lembra como ele foi transformado antes de passar.',
      'Memória de histórias: alguém conta três fatos fictícios e o grupo tenta recordar os detalhes.',
      'Sequência do alfabeto: citem palavras de uma categoria seguindo a ordem alfabética.',
      'O que mudou?: todos fecham os olhos enquanto o líder muda a posição de um objeto comum; descubram a alteração.',
      'Mapa mental: escolham um tema e tentem lembrar o maior número de palavras relacionadas.',
      'Contagem coletiva: contem até vinte sem combinar a ordem; se duas pessoas falarem juntas, recomeçam com calma.',
      'Memória musical: criem uma sequência curta de sons suaves e repitam na ordem correta.',
      'Três detalhes: observem um objeto por dez segundos e descrevam três características depois de escondê-lo.',
      'História em cadeia: cada pessoa repete a última frase e acrescenta uma nova.',
      'Sequência de gestos: o grupo cria quatro gestos e tenta executá-los sem esquecer a ordem.',
      'Palavra intrusa: falem quatro palavras de uma categoria e uma de outra; descubram qual não combina.',
      'Memória de cores: o líder fala três cores; o grupo repete e acrescenta uma nova.',
      'Atenção ao som: identifiquem sons comuns do ambiente sem sair do lugar.',
      'Recordação positiva: cada pessoa cita uma ideia ou aprendizado mencionado durante o encontro.',
      'Desafio dos detalhes: descrevam um caminho conhecido usando cinco pontos de referência, sem informar endereço.',
      "Observe cinco objetos por vinte segundos e depois liste os que lembrar.",
      "Escute seis palavras e repita na mesma ordem.",
      "Memorize quatro gestos simples e reproduza na ordem.",
      "Escute uma história curta e identifique três detalhes.",
      "Uma pessoa diz uma palavra; cada participante repete as anteriores e acrescenta outra.",
      "Observe um desenho por quinze segundos e descreva seus elementos.",
      "Memorize cinco nomes fictícios e associe cada um a uma característica inventada.",
      "Depois de ouvir uma lista de objetos, identifique qual não foi mencionado."
    ]
  },
  logicPuzzles: {
    title: 'Desafios de lógica',
    description: 'Enigmas para pensar em grupo; dê tempo para encontrar a solução.',
    items: [
      "Se hoje é terça-feira, que dia será daqui a dez dias? Resposta: sexta-feira.",
      "Dois pais e dois filhos foram pescar; cada um pescou um peixe, mas só havia três peixes. Como? Eram avô, pai e filho.",
      "Uma sala tem quatro cantos e um gato em cada canto. Cada gato vê três gatos. Quantos gatos? Quatro.",
      "Qual número vem a seguir: 2, 4, 8, 16? Resposta: 32.",
      "Você tem três caixas identificadas incorretamente: maçãs, laranjas e mistura. Pode retirar uma fruta de uma caixa. Qual abre primeiro? A identificada mistura.",
      "Um relógio atrasa cinco minutos por hora. Quanto atrasa em quatro horas? Vinte minutos.",
      "Qual mês tem 28 dias? Todos os meses.",
      "Uma família tem cinco irmãs e cada irmã tem um irmão. Quantos filhos são? Seis.",
      "O que pesa mais: um quilo de algodão ou um quilo de ferro? Pesam igual.",
      "Complete a sequência: 1, 1, 2, 3, 5, 8... Resposta: 13.",
      "Há dez velas acesas e duas se apagam. Quantas sobram no final, se as outras queimarem? Duas.",
      "Se ultrapassar quem está em segundo lugar numa corrida, em que posição fica? Segundo.",
      "Um fazendeiro tinha 17 ovelhas; todas menos nove foram embora. Quantas ficaram? Nove.",
      "Qual é o próximo número: 5, 10, 20, 40? Oitenta.",
      "Uma palavra tem cinco letras, começa com P, termina com O e é usada para escrever. Qual? Papel (ajuste: seis letras); perceba a pegadinha.",
      "Três interruptores ficam fora de uma sala e uma lâmpada dentro. Como descobrir qual controla a lâmpada entrando uma vez? Pense em luz e calor.",
      "Se há três maçãs e você pega duas, quantas tem? Duas, as que pegou.",
      "Qual é o menor número inteiro positivo divisível por 2, 3 e 5? Trinta.",
      "Um ônibus elétrico segue para o norte. Para que lado vai a fumaça? Não produz fumaça.",
      "Qual número fica igual quando lido de cabeça para baixo? 0 ou 8, dependendo da fonte.",
      "Uma pessoa nasceu em 2000 e completou 20 anos em 2010. Como? Os anos são a.C.",
      "O que pode ser colocado entre 7 e 8 para formar um número maior que 7 e menor que 8? Uma vírgula.",
      "Se cinco máquinas fazem cinco peças em cinco minutos, quanto tempo 100 máquinas levam para fazer 100 peças? Cinco minutos.",
      "Há seis copos em fila: três cheios e três vazios. Movendo apenas um copo, altere para cheio/vazio alternados.",
      "Qual é o próximo termo: segunda, terça, quarta...? Quinta-feira.",
      "Uma equipe divide doze tarefas igualmente entre quatro pessoas. Quantas para cada uma?",
      "Se hoje é terça-feira, que dia será daqui a dez dias?",
      "A sequência é 2, 4, 8, 16. Qual o próximo número?",
      "Quatro atividades precisam caber em meia hora. Como dividir o tempo igualmente?",
      "Se cada equipe recebe três cartões e há quatro equipes, quantos cartões são necessários?",
      "Uma atividade começa às 14h35 e dura 15 minutos. A que horas termina?",
      "Descubra a regra: 1 vira 3, 2 vira 6, 3 vira 9. Quanto vira 5?",
      "Como organizar seis participantes em duplas sem deixar ninguém de fora?"
    ]
  },
  sentenceChallenges: {
    title: 'Desafios de frases',
    description: 'Propostas orais para criar frases, títulos e pequenas histórias.',
    items: [
      "Complete: “Se eu pudesse inventar uma brincadeira nova, ela…”",
      "Termine a frase usando uma palavra inesperada: “Naquela manhã, o grupo encontrou…”",
      "Crie uma frase que tenha as palavras amizade, coragem e caminho.",
      "Diga uma frase inteira sem usar a letra A.",
      "Complete com humor leve: “O objeto mais improvável para levar a uma reunião seria…”",
      "Crie um título para um filme sobre um grupo que resolve problemas juntos.",
      "Transforme “hoje foi um bom dia” em uma frase poética.",
      "Faça uma frase com exatamente sete palavras sobre cooperação.",
      "Complete: “Uma ideia pequena pode se tornar…”",
      "Crie uma frase que comece com “Apesar da chuva…”",
      "Diga uma frase em que todas as palavras comecem com a letra P.",
      "Resuma uma história inventada em apenas dez palavras.",
      "Crie um slogan positivo para a equipe, com no máximo seis palavras.",
      "Complete: “Quando alguém novo chega, podemos…”",
      "Invente uma manchete divertida sobre uma descoberta imaginária.",
      "Diga uma frase que contenha três palavras terminadas em -ção.",
      "Crie uma pergunta cuja resposta seja “depende”.",
      "Conte uma situação cotidiana como se fosse uma notícia urgente.",
      "Complete: “O melhor ingrediente de uma equipe é…”",
      "Invente um nome para uma cidade onde todos ajudam uns aos outros.",
      "Faça uma frase usando uma comparação com o sol.",
      "Crie um final surpreendente para: “A porta se abriu e…”",
      "Diga uma frase que tenha começo, meio e fim em até oito palavras.",
      "Transforme uma reclamação comum em uma sugestão construtiva.",
      "Crie uma frase de incentivo sem usar as palavras “força” ou “desistir”. ",
      "Complete: 'Uma equipe forte não é aquela que…, mas aquela que…'.",
      "Crie uma frase usando coragem, respeito e atitude.",
      "Resuma uma brincadeira em exatamente dez palavras.",
      "Transforme 'Vamos trabalhar juntos' em um convite acolhedor.",
      "Complete: 'Mesmo quando é difícil…'.",
      "Escreva uma mensagem para receber uma pessoa nova no grupo.",
      "Complete: 'Aprendi algo importante hoje quando…'.",
      "Explique uma regra de jogo em apenas duas frases claras."
    ]
  },
  teamChallenges: {
    title: 'Desafios em equipe',
    description: 'Desafios cooperativos em que todos podem contribuir.',
    items: [
      "Em roda, contem até 15 sem combinar quem fala; se houver falas simultâneas, recomecem com calma.",
      "Criem juntos três regras para que todos se sintam acolhidos na brincadeira.",
      "Em duplas, cada pessoa acrescenta uma ideia para organizar um encontro comunitário.",
      "Escolham oralmente cinco qualidades importantes para uma equipe e expliquem uma delas.",
      "Criem uma história coletiva em que cada pessoa acrescente somente uma frase.",
      "Imaginem que têm dez minutos para receber visitantes; dividam verbalmente as tarefas.",
      "Cada pessoa oferece uma ideia para tornar uma atividade acessível a quem prefere observar.",
      "Criem um lema de grupo com uma palavra sugerida por cada participante.",
      "Planejem uma ação de gentileza que não exija dinheiro nem exposição de ninguém.",
      "Uma pessoa descreve um desenho imaginário e a equipe tenta reproduzi-lo no ar com gestos.",
      "Organizem em conjunto uma lista de cinco passos para resolver um desafio cotidiano.",
      "Em roda, cada pessoa reconhece uma contribuição positiva que o grupo pode oferecer.",
      "Criem um roteiro de boas-vindas de 30 segundos para novos participantes.",
      "Escolham um problema fictício e apresentem três soluções respeitosas.",
      "Inventem uma campanha de cuidado com o espaço compartilhado.",
      "Façam uma corrente de ideias: cada sugestão deve aproveitar algo da anterior.",
      "Criem uma história com cinco personagens, cada um com uma habilidade útil.",
      "Planejem uma atividade em que pessoas tímidas possam participar sem falar em público.",
      "Descrevam uma equipe ideal usando uma palavra por pessoa.",
      "Escolham um objeto comum e imaginem cinco usos cooperativos e seguros.",
      "Criem um desafio em que ninguém seja eliminado e todos contribuam.",
      "Em pequenos grupos, inventem uma saudação original e simples.",
      "Façam uma lista coletiva de atitudes que demonstram respeito em uma conversa.",
      "Imaginem como adaptar uma brincadeira para espaço pequeno e grupo grande.",
      "Criem um agradecimento coletivo para pessoas que ajudam nos bastidores.",
      "Criem três atitudes para que todos tenham oportunidade de participar.",
      "Cada pessoa sugere uma tarefa e o grupo organiza a ordem de execução.",
      "Reconheçam uma contribuição coletiva de cada integrante.",
      "Inventem um nome de equipe e expliquem o valor que representa.",
      "Planejem uma atividade de cinco minutos sem materiais.",
      "Escolham uma situação fictícia de conflito e proponham solução respeitosa.",
      "Cada integrante acrescenta uma ideia para melhorar o próximo encontro.",
      "Definam como acolher alguém que prefere observar antes de participar."
    ]
  },
  biblicalQuiz: {
    title: 'Quiz bíblico',
    description: 'Perguntas bíblicas com respostas para o líder conduzir a rodada.',
    items: [
      "Quem construiu a arca? Resposta: Noé.",
      "Quem foi lançado na cova dos leões? Resposta: Daniel.",
      "Qual jovem enfrentou Golias? Resposta: Davi.",
      "Quem recebeu os Dez Mandamentos? Resposta: Moisés.",
      "Em qual cidade Jesus nasceu? Resposta: Belém.",
      "Quem foi a mãe de Jesus? Resposta: Maria.",
      "Qual discípulo negou Jesus três vezes? Resposta: Pedro.",
      "Quem foi engolido por um grande peixe? Resposta: Jonas.",
      "Qual é o primeiro livro da Bíblia? Resposta: Gênesis.",
      "Qual é o último livro da Bíblia? Resposta: Apocalipse.",
      "Quem interpretou sonhos no Egito? Resposta: José.",
      "Quem batizou Jesus? Resposta: João Batista.",
      "Quantos discípulos Jesus escolheu? Resposta: Doze.",
      "Quem era conhecido por sua grande força e cabelo? Resposta: Sansão.",
      "Quem subiu em uma árvore para ver Jesus? Resposta: Zaqueu.",
      "Qual rainha visitou Salomão para conhecer sua sabedoria? Resposta: Rainha de Sabá.",
      "Quem disse: “Eis-me aqui, envia-me a mim”? Resposta: Isaías.",
      "Qual discípulo era cobrador de impostos? Resposta: Mateus.",
      "Quem acompanhou Noemi com fidelidade? Resposta: Rute.",
      "Qual profeta enfrentou os profetas de Baal no monte Carmelo? Resposta: Elias.",
      "Quem foi escolhido para substituir Judas entre os apóstolos? Resposta: Matias.",
      "Qual mulher escondeu os espias em Jericó? Resposta: Raabe.",
      "Quem recebeu a visita do anjo Gabriel anunciando o nascimento de Jesus? Resposta: Maria.",
      "Em qual jardim Jesus orou antes de ser preso? Resposta: Getsêmani.",
      "Qual apóstolo escreveu muitas cartas do Novo Testamento? Resposta: Paulo.",
      "Qual discípulo trabalhava como cobrador de impostos? (Mateus.)",
      "Quem interpretou os sonhos do faraó? (José.)",
      "Em qual cidade Jesus nasceu? (Belém.)",
      "Quem foi lançado na cova dos leões? (Daniel.)",
      "Qual era o nome da mãe de Samuel? (Ana.)",
      "Quem recebeu os Dez Mandamentos? (Moisés.)",
      "Qual livro vem depois dos Salmos? (Provérbios.)",
      "Quem foi escolhido para substituir Judas entre os apóstolos? (Matias.)"
    ]
  },
  creativePrompts: {
    title: 'Criatividade e imaginação',
    description: 'Ideias abertas para estimular imaginação e conversa.',
    items: [
      "Invente um animal imaginário e descreva três características dele.",
      "Crie uma ilha fictícia e escolha três regras de convivência para seus habitantes.",
      "Imagine um aplicativo que ajuda as pessoas a praticar gentileza. Como funcionaria?",
      "Invente um feriado dedicado a agradecer alguém. Como seria comemorado?",
      "Crie um personagem que resolve conflitos ouvindo as pessoas.",
      "Imagine uma biblioteca onde os livros contam histórias diferentes a cada leitura.",
      "Crie um nome e um lema para uma equipe de exploradores de ideias.",
      "Descreva uma máquina imaginária que economiza tempo em uma tarefa cotidiana.",
      "Invente uma tradição positiva que poderia unir vizinhos.",
      "Crie um programa de rádio de um minuto com uma mensagem de esperança.",
      "Imagine uma cidade sem placas; como as pessoas se orientariam?",
      "Descreva um museu dedicado às pequenas conquistas do dia a dia.",
      "Crie um jogo sem vencedores nem eliminados, em que todos colaboram.",
      "Invente uma profissão do futuro que ajude a comunidade.",
      "Imagine que uma árvore pode guardar lembranças; que história ela contaria?",
      "Crie uma campanha para cuidar melhor dos espaços públicos.",
      "Invente um objeto que simbolize amizade e explique seu significado.",
      "Descreva um planeta onde a principal moeda é a gentileza.",
      "Crie uma história cujo personagem principal seja uma ideia.",
      "Imagine uma escola que ensina uma habilidade prática por dia. Qual seria a primeira?",
      "Invente um desafio de sete dias para melhorar a convivência do grupo.",
      "Crie uma ponte imaginária entre duas comunidades e explique o que ela representa.",
      "Imagine que cada pessoa tem um superpoder de convivência. Qual seria o seu?",
      "Descreva uma festa em que cada pessoa compartilha uma habilidade, sem competição.",
      "Crie uma mensagem curta para acolher alguém que está chegando pela primeira vez.",
      "Invente uma brincadeira de apresentação que dure menos de três minutos.",
      "Crie um símbolo para representar perseverança.",
      "Imagine uma campanha para incentivar a leitura entre amigos.",
      "Descreva um encontro em que todos possam contribuir.",
      "Invente uma história curta sobre uma equipe que aprende a escutar.",
      "Crie um nome para um projeto de cuidado com a comunidade.",
      "Imagine um jogo em que respostas erradas também ajudam a equipe.",
      "Invente uma tradição semanal que estimule gratidão e colaboração."
    ]
  },

  integrationPrompts: {
    title: 'Integração e conexão',
    description: 'Dinâmicas de conversa para aproximar pessoas e descobrir afinidades.',
    items: [
      "Em duplas, descubram três interesses em comum em dois minutos.",
      "Cada pessoa escolhe uma palavra que represente o que espera do encontro.",
      "Conte uma habilidade que gostaria de aprender com alguém do grupo.",
      "Formem uma roda e digam uma qualidade que ajuda uma equipe a acolher bem.",
      "Em duplas, inventem um cumprimento respeitoso que não precise de contato físico.",
      "Descubram uma atividade que todos da dupla gostariam de experimentar.",
      "Cada participante completa: 'Uma coisa que posso ensinar é…'.",
      "Façam uma rodada de nomes e uma preferência simples, sem repetir respostas.",
      "Em pequenos grupos, encontrem um tema sobre o qual todos gostariam de conversar.",
      "Cada pessoa indica uma música, livro ou atividade que recomenda, sem precisar explicar.",
      "Criem um lema de quatro palavras para representar a união do grupo.",
      "Em duplas, contem uma pequena conquista que desejam compartilhar.",
      "Descubram uma forma simples de incluir quem está chegando pela primeira vez.",
      "Cada pessoa diz uma atitude que faz uma conversa ser respeitosa.",
      "Em grupo, encontrem cinco coisas que podem fazer juntos sem gastar dinheiro.",
      "Escolham uma palavra positiva e expliquem diferentes maneiras de colocá-la em prática.",
      "Façam uma corrente de agradecimentos por atitudes coletivas, sem obrigar ninguém a falar.",
      "Em duplas, cada um apresenta uma ideia de passeio ou atividade acessível para o grupo.",
      "Criem três perguntas leves para receber novos participantes.",
      "Concluam com uma frase coletiva que comece por: 'Aqui, podemos…'.",
      "Em duplas, encontrem uma experiência de aprendizado em comum.",
      "Cada participante diz seu nome e uma atividade que gostaria de experimentar.",
      "Criem três perguntas acolhedoras para novos integrantes.",
      "Descubram uma habilidade diferente presente em cada pessoa.",
      "Completem: 'Uma coisa que posso oferecer ao grupo é…'.",
      "Escolham uma palavra que represente o grupo e expliquem suas escolhas.",
      "Encontrem uma atividade que todos possam fazer sem comprar nada.",
      "Cada pessoa sugere uma forma de tornar o encontro mais participativo."
    ]
  },
  drawingChallenges: {
    title: 'Desafios de desenho',
    description: 'Propostas para desenhar, descrever e interpretar. Também funcionam com desenho no ar.',
    items: [
      "Desenhe uma casa usando apenas cinco formas geométricas.",
      "Represente amizade sem desenhar pessoas.",
      "Desenhe um caminho com três obstáculos e uma solução para cada um.",
      "Faça um desenho de olhos fechados e deixe o grupo imaginar o que é.",
      "Desenhe um objeto comum visto de um ângulo inesperado.",
      "Em dupla, uma pessoa descreve uma figura simples e a outra desenha sem ver o modelo.",
      "Desenhe uma ponte que represente cooperação.",
      "Crie um símbolo para o encontro e explique o significado.",
      "Desenhe uma árvore em que cada galho represente uma qualidade positiva.",
      "Represente uma história conhecida usando apenas três símbolos.",
      "Desenhe um mapa fictício com quatro lugares e dê nomes criativos a eles.",
      "Faça um desenho usando somente linhas retas.",
      "Desenhe uma invenção que ajude a comunidade.",
      "Represente uma emoção por meio de cores e formas, sem escrever seu nome.",
      "Em equipe, cada pessoa acrescenta uma parte ao mesmo desenho.",
      "Desenhe um animal imaginário e invente um nome para ele.",
      "Faça um desenho de memória após observar um objeto por alguns segundos.",
      "Desenhe uma cena com começo, meio e fim em três quadros.",
      "Crie um logotipo simples para uma equipe fictícia.",
      "Desenhe no ar uma forma e convide o grupo a adivinhar.",
      "Desenhe um objeto usando somente círculos e triângulos.",
      "Crie um mapa ilustrado de um lugar imaginário de convivência.",
      "Desenhe uma cena de trabalho em equipe sem desenhar pessoas.",
      "Faça um desenho com quatro elementos escondidos para o grupo encontrar.",
      "Represente esperança usando apenas formas e linhas.",
      "Uma pessoa descreve uma figura geométrica e a outra desenha.",
      "Desenhe três quadros mostrando um problema e uma solução.",
      "Crie um emblema para uma equipe que valoriza respeito e cooperação."
    ]
  },
  cooperationChallenges: {
    title: 'Missões de cooperação',
    description: 'Desafios em que o resultado depende de escuta, planejamento e participação de todos.',
    items: [
      "Em equipe, organizem uma sequência de cinco tarefas imaginárias para preparar um evento.",
      "Criem uma solução para acolher alguém novo sem exigir que fale em público.",
      "Construam uma história em que cada pessoa acrescenta uma frase e respeita a ideia anterior.",
      "Escolham três regras para que um jogo seja justo e inclusivo.",
      "Planejem uma campanha de gentileza que não precise de dinheiro.",
      "Resolva em grupo: como dividir uma tarefa grande em pequenas etapas?",
      "Criem um mapa de talentos fictício e distribuam funções complementares.",
      "Em roda, passem uma ideia adiante; cada pessoa deve acrescentar uma melhoria.",
      "Inventem uma ponte imaginária entre duas equipes que discordam e proponham um diálogo.",
      "Organizem oralmente uma lista de prioridades para um encontro comunitário.",
      "Criem um desafio em que não exista eliminação e todos tenham uma contribuição.",
      "Descrevam como montar uma torre de papel, combinando funções antes de começar.",
      "Em equipe, encontrem três maneiras de resolver um mal-entendido com respeito.",
      "Criem um plano de cinco passos para cuidar de um espaço compartilhado.",
      "Cada pessoa sugere uma peça para um quebra-cabeça imaginário; juntem as ideias em uma solução.",
      "Façam uma rodada em que cada participante resume a ideia anterior antes de acrescentar outra.",
      "Planejem uma gincana com tarefas de fala, memória, criatividade e cooperação.",
      "Criem uma mensagem coletiva de incentivo para outra equipe.",
      "Escolham um problema cotidiano fictício e apresentem duas soluções possíveis.",
      "Concluam dizendo qual atitude ajudou mais o grupo a trabalhar em conjunto.",
      "Planejem uma ação de acolhimento e distribuam responsabilidades.",
      "Criem instruções para uma tarefa imaginária, cada pessoa contribuindo com uma etapa.",
      "Cada pessoa propõe uma solução e o grupo combina as ideias.",
      "Organizem uma apresentação em que todos tenham uma função.",
      "Imaginem que precisam preparar uma sala em dez minutos: dividam as tarefas.",
      "Construam uma história coletiva respeitando a contribuição anterior.",
      "Definam três formas de garantir que ninguém fique excluído.",
      "Planejem uma campanha de cuidado com o ambiente da comunidade."
    ]
  },
  reflectionPrompts: {
    title: 'Cartões de reflexão',
    description: 'Perguntas abertas para pensar e conversar sem exposição ou respostas obrigatórias.',
    items: [
      "Que atitude pequena pode tornar o ambiente mais acolhedor?",
      "O que ajuda você a ouvir alguém com atenção?",
      "Como podemos transformar uma boa intenção em uma ação concreta?",
      "Que valor deve orientar nossas escolhas em grupo?",
      "Qual aprendizado recente você gostaria de levar para a semana?",
      "Como agir quando duas pessoas têm opiniões diferentes?",
      "O que significa reconhecer a contribuição de cada pessoa?",
      "Que hábito simples ajuda a manter bons relacionamentos?",
      "Como oferecer ajuda sem tirar a autonomia de alguém?",
      "Qual é uma maneira respeitosa de pedir desculpas?",
      "O que torna uma conversa segura e agradável?",
      "Como podemos demonstrar gratidão por atitudes cotidianas?",
      "Que exemplo positivo você gostaria de seguir?",
      "Qual pequena mudança pode melhorar nosso próximo encontro?",
      "Como equilibrar falar e escutar em uma conversa?",
      "O que significa cumprir um compromisso com responsabilidade?",
      "Como incentivar alguém sem fazer comparações?",
      "Que atitude ajuda a construir confiança em uma equipe?",
      "Qual ensinamento você gostaria de praticar mais nesta semana?",
      "Complete: 'Quero contribuir com o grupo quando…'.",
      "Que atitude você pode praticar para ouvir melhor alguém?",
      "Como reconhecer uma contribuição que costuma passar despercebida?",
      "Qual a diferença entre ajudar e decidir pelo outro?",
      "Que escolha simples demonstra responsabilidade nesta semana?",
      "Como podemos discordar sem desrespeitar?",
      "Que valor gostaria de ver mais presente nas atividades?",
      "Como transformar uma crítica em sugestão construtiva?",
      "Que atitude torna um ambiente mais seguro para conversar?"
    ]
  },
  bibleDiscovery: {
    title: 'Descobertas bíblicas',
    description: 'Roteiros de observação para explorar o texto bíblico com contexto e participação.',
    items: [
      "Leia Marcos 4:35–41. Quais acontecimentos aparecem na passagem e que pergunta os discípulos fazem?",
      "Leia Lucas 10:25–37. Quais atitudes do samaritano são destacadas no texto?",
      "Leia Lucas 15:11–24. Como a atitude do pai muda a direção da história?",
      "Leia João 13:1–17. O que Jesus faz e que exemplo apresenta aos discípulos?",
      "Leia Mateus 5:1–12. Escolha uma bem-aventurança e explique o que chamou sua atenção.",
      "Leia Salmo 23. Quais imagens o salmista usa para falar de cuidado?",
      "Leia Provérbios 15:1–4. O que o texto ensina sobre palavras e respostas?",
      "Leia Tiago 1:19–22. Quais atitudes são apresentadas como importantes para ouvir e praticar?",
      "Leia Gálatas 5:22–23. Quais aspectos do fruto do Espírito aparecem na passagem?",
      "Leia 1 Coríntios 13:4–7. Identifique duas características do amor descritas por Paulo.",
      "Leia Mateus 7:24–27. Qual diferença existe entre as duas construções da parábola?",
      "Leia Atos 2:42–47. Que práticas aparecem na vida da primeira comunidade cristã?",
      "Leia Filipenses 2:1–5. Como o texto orienta a convivência e a consideração pelo próximo?",
      "Leia Miqueias 6:8. Quais três orientações são destacadas pelo profeta?",
      "Leia Efésios 4:25–32. Escolha uma orientação prática para a convivência.",
      "Leia Lucas 19:1–10. O que muda na atitude de Zaqueu após encontrar Jesus?",
      "Leia Mateus 14:13–21. Como os discípulos participam da situação narrada?",
      "Leia Rute 1:16–18. Que compromisso aparece nas palavras de Rute?",
      "Leia Daniel 1:8–16. Como Daniel apresenta sua decisão e conversa sobre ela?",
      "Leia João 15:1–8. Que relação a imagem da videira apresenta?",
      "Leia Gênesis 12:1–4. Qual orientação Deus deu a Abrão e como ele respondeu?",
      "Leia Êxodo 3:1–12. Como Moisés reage ao chamado?",
      "Leia 1 Samuel 17:32–50. Quais motivos Davi apresenta para enfrentar Golias?",
      "Leia Ester 4:10–16. Qual decisão Ester precisa tomar?",
      "Leia Marcos 2:1–12. Como os amigos demonstram perseverança?",
      "Leia Lucas 8:4–15. Quais tipos de solo aparecem na parábola?",
      "Leia Atos 9:10–19. Qual papel Ananias desempenha na história?",
      "Leia Filipenses 4:4–9. Que orientações aparecem sobre pensamentos e atitudes?"
    ]
  },
  eventChallenges: {
    title: 'Missões para eventos',
    description: 'Materiais para gincanas, encontros especiais e ações coletivas.',
    items: [
      "Missão acolhimento: criem uma recepção de três passos para quem chega pela primeira vez.",
      "Missão memória: listem cinco momentos positivos que a equipe gostaria de construir.",
      "Missão criatividade: inventem um tema, um lema e uma atividade para um encontro.",
      "Missão solidariedade: planejem uma ação útil à comunidade sem expor quem receberá ajuda.",
      "Missão organização: distribuam as tarefas de um evento em antes, durante e depois.",
      "Missão comunicação: escrevam oralmente um convite claro com data, horário, local e objetivo fictícios.",
      "Missão equipe: criem um grito de equipe respeitoso e fácil de lembrar.",
      "Missão história: contem em grupo uma narrativa sobre uma comunidade que se une para resolver um problema.",
      "Missão gratidão: preparem uma mensagem coletiva de agradecimento aos voluntários.",
      "Missão sustentabilidade: proponham três formas de reduzir desperdício em um evento.",
      "Missão acessibilidade: encontrem maneiras de adaptar uma brincadeira para diferentes participantes.",
      "Missão tempo: organizem uma programação fictícia de 30 minutos em blocos.",
      "Missão pistas: criem três pistas sobre um tema positivo para uma caça ao tesouro de papel.",
      "Missão valores: escolham três valores e criem um exemplo prático para cada um.",
      "Missão mural: inventem títulos para um mural de aprendizados do grupo.",
      "Missão talentos: identifiquem funções diferentes que ajudam um evento a acontecer.",
      "Missão paz: proponham uma forma respeitosa de resolver um desacordo durante a organização.",
      "Missão celebração: criem uma atividade sem eliminação para incluir todos.",
      "Missão comunicação visual: desenhem um símbolo simples para divulgar o tema do encontro.",
      "Missão encerramento: escrevam uma frase coletiva que resuma o propósito do evento.",
      "Organizem uma recepção com saudação, orientação e pessoa de apoio.",
      "Inventem uma gincana que valorize habilidades diferentes.",
      "Planejem um encerramento com agradecimentos e próximos passos.",
      "Criem uma atividade de integração para participantes que não se conhecem.",
      "Proponham uma missão solidária que respeite a privacidade de quem recebe apoio.",
      "Montem uma lista de materiais reutilizáveis para um evento sustentável.",
      "Escrevam um roteiro de abertura de um minuto para um encontro especial.",
      "Planejem uma estação de jogos sem competição ou eliminação."
    ]
  },
};

// Complementa o acervo principal com materiais adicionais por categoria.
for (const [key, items] of Object.entries(extraActivityMaterials)) {
  const pack = packs[key as PackKey];
  if (pack) pack.items.push(...items);
}

const packLabels: { key: PackKey; label: string; icon: typeof Mic }[] = [
  { key: 'tongueTwisters', label: 'Trava-línguas', icon: Mic },
  { key: 'questions', label: 'Perguntas', icon: MessageCircle },
  { key: 'actions', label: 'Mímicas', icon: Theater },
  { key: 'storyStarts', label: 'Histórias', icon: BookOpen },
  { key: 'faithPrompts', label: 'Reflexão', icon: Lightbulb },
  { key: 'riddles', label: 'Charadas', icon: Puzzle },
  { key: 'wordGames', label: 'Palavras', icon: Search },
  { key: 'memoryChallenges', label: 'Memória', icon: Brain },
  { key: 'logicPuzzles', label: 'Lógica', icon: Calculator },
  { key: 'sentenceChallenges', label: 'Frases', icon: Quote },
  { key: 'teamChallenges', label: 'Equipe', icon: Users },
  { key: 'biblicalQuiz', label: 'Quiz bíblico', icon: BookOpen },
  { key: 'creativePrompts', label: 'Criatividade', icon: Sparkles },
  { key: 'integrationPrompts', label: 'Integração', icon: Users },
  { key: 'drawingChallenges', label: 'Desenho', icon: Quote },
  { key: 'cooperationChallenges', label: 'Cooperação', icon: Users },
  { key: 'reflectionPrompts', label: 'Reflexões', icon: Lightbulb },
  { key: 'bibleDiscovery', label: 'Estudo bíblico', icon: BookOpen },
  { key: 'eventChallenges', label: 'Eventos', icon: Sparkles }
];

function normalize(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');
}

function suggestPack(item: ActivityInput): PackKey {
  const text = normalize([item.id, item.title, item.summary, item.objective, item.materials, ...item.steps].join(' '));
  const category = normalize(item.category);

  // Primeiro identifica o formato específico da brincadeira.
  if (/trava.?lingua|diccao|pronuncia|frase desafiadora/.test(text)) return 'tongueTwisters';
  if (/desenho|ilustrar|esboco|figura|pintura/.test(text)) return 'drawingChallenges';
  if (/charada|adivinha/.test(text)) return 'riddles';
  if (/logica|enigma|raciocinio|quebra.?cabeca/.test(text)) return 'logicPuzzles';
  if (/palavra proibida|palavras cruzadas|jogo de palavras|rima|soletrar|alfabeto/.test(text)) return 'wordGames';
  if (/memoria|observacao|atencao|sequencia|lembrar/.test(text)) return 'memoryChallenges';
  if (/quiz|perguntas biblicas|conhecimento biblico|gincana biblica/.test(text)) return 'biblicalQuiz';
  if (/estudo biblico|detetives do texto|versiculo em contexto|parabola/.test(text)) return 'bibleDiscovery';
  if (/oracao|estacoes de oracao|salmo em oracao/.test(text)) return 'faithPrompts';
  if (/torre|ponte|cooperativ|colabor|missao em equipe|desafio coletivo/.test(text)) return 'cooperationChallenges';
  if (/equipe|grupo|uniao|rede de cuidado|duplas de encorajamento/.test(text)) return 'teamChallenges';
  if (/mimica|gesto|acao|maestro|representar|adivinhar/.test(text)) return 'actions';
  if (/historia|narrativa|palavra por palavra|conto/.test(text)) return 'storyStarts';
  if (/frase|completar|criacao de texto|palavras/.test(text)) return 'sentenceChallenges';
  if (/criatividade|imagina|inventar|criacao/.test(text)) return 'creativePrompts';
  if (/reflexao|prioridades|mochila invisivel|espelho de palavras/.test(text)) return 'reflectionPrompts';
  if (/evento|gincana|capsula|mural|solidariedade|festival|celebracao/.test(text) || category === 'eventos-especiais') return 'eventChallenges';
  if (/trabalho em equipe|missao coletiva|construcao em grupo|desafio cooperativo|teia de conexao|no humano|cadeiras musical|circuito de acolhimento/.test(text)) return 'cooperationChallenges';
  if (/palavra proibida|palavras cruzadas|correio eletronico|corrente de palavras|rima|soletrar|alfabeto/.test(text)) return 'wordGames';
  if (/mimica|gesto|espelho do vizinho|adivinhe o hobby|emoji humano|expressao corporal/.test(text)) return 'actions';
  if (/historia relampago|historia coletiva|objeto misterioso|conto|narrativa/.test(text)) return 'storyStarts';
  if (/quiz|fato ou ficcao|conhecimento biblico|perguntas biblicas|festival de versiculos/.test(text)) return 'biblicalQuiz';
  if (/oracao|estacoes de oracao|salmo em oracao|momento de avivamento/.test(text)) return 'faithPrompts';

  // Depois usa a categoria como orientação para atividades sem palavras-chave claras.
  if (category === 'quebra-gelo') return 'integrationPrompts';
  if (category === 'integracao' || category === 'conversas-e-conexoes' || category === 'pequenos-grupos-e-celulas') return 'integrationPrompts';
  if (category === 'jogos-e-desafios') return 'cooperationChallenges';
  if (category === 'reflexao') return 'reflectionPrompts';
  if (category === 'com-a-biblia') return 'bibleDiscovery';
  if (category === 'comunhao') return 'teamChallenges';
  if (category === 'fe-e-proposito' || category === 'momentos-de-avivamento') return 'faithPrompts';
  if (category === 'descontracao') return 'creativePrompts';
  if (/pergunta|conversa|apresentacao|afinidade|conhecer|roda|sem material|nenhum/.test(text)) return 'questions';
  return 'questions';
}

type MeetingTemplateKey = 'welcome' | 'teamwork' | 'bible' | 'creative';

const meetingTemplates: Record<MeetingTemplateKey, {
  title: string;
  purpose: string;
  estimatedTime: string;
  blocks: { name: string; time: string; guidance: string; lead: string }[];
}> = {
  welcome: {
    title: 'Encontro de acolhimento',
    purpose: 'Criar um ambiente respeitoso, aproximar participantes e apresentar o objetivo do encontro.',
    estimatedTime: '25 a 30 minutos',
    blocks: [
      { name: 'Recepção', time: '5 min', guidance: 'Cumprimente cada pessoa, apresente o espaço e explique brevemente a programação.', lead: 'Equipe de acolhimento' },
      { name: 'Quebra-gelo', time: '5 min', guidance: 'Use uma pergunta leve ou uma proposta de integração. Ninguém precisa responder se não quiser.', lead: 'Pessoa que conduz' },
      { name: 'Atividade principal', time: '10 a 15 min', guidance: 'Use a atividade selecionada nesta página, adaptando as regras ao grupo.', lead: 'Pessoa responsável pela atividade' },
      { name: 'Fechamento', time: '5 min', guidance: 'Agradeça a presença e convide quem desejar a compartilhar uma impressão ou sugestão.', lead: 'Pessoa que conduz' }
    ]
  },
  teamwork: {
    title: 'Encontro de cooperação',
    purpose: 'Praticar comunicação, divisão equilibrada de tarefas e colaboração.',
    estimatedTime: '30 a 40 minutos',
    blocks: [
      { name: 'Abertura e objetivo', time: '5 min', guidance: 'Apresente o desafio e combine respeito, escuta e participação voluntária.', lead: 'Pessoa que conduz' },
      { name: 'Organização das equipes', time: '5 min', guidance: 'Forme duplas ou pequenos grupos e distribua funções sem sobrecarregar ninguém.', lead: 'Apoio aos grupos' },
      { name: 'Desafio cooperativo', time: '15 a 20 min', guidance: 'Realize a atividade selecionada ou escolha uma proposta de cooperação do assistente.', lead: 'Facilitadores dos grupos' },
      { name: 'Compartilhamento e fechamento', time: '5 a 10 min', guidance: 'Conversem sobre o que ajudou a equipe e o que pode melhorar no próximo encontro.', lead: 'Pessoa que conduz' }
    ]
  },
  bible: {
    title: 'Encontro de descoberta bíblica',
    purpose: 'Ler um trecho bíblico, observar seu contexto e conversar sobre aprendizados práticos com respeito.',
    estimatedTime: '30 a 40 minutos',
    blocks: [
      { name: 'Boas-vindas', time: '5 min', guidance: 'Apresente o tema e explique que perguntas e diferentes ritmos de participação são bem-vindos.', lead: 'Pessoa que conduz' },
      { name: 'Leitura e observação', time: '10 min', guidance: 'Escolha previamente uma passagem, leia o texto e identifique personagens, acontecimentos e palavras importantes.', lead: 'Responsável pela leitura' },
      { name: 'Conversa e atividade', time: '10 a 15 min', guidance: 'Use uma pergunta de reflexão ou a atividade selecionada. Convide, sem pressionar, à participação.', lead: 'Facilitador da conversa' },
      { name: 'Aplicação e encerramento', time: '5 a 10 min', guidance: 'Resuma os pontos principais e convide cada pessoa a pensar em uma aplicação possível.', lead: 'Pessoa que conduz' }
    ]
  },
  creative: {
    title: 'Encontro de criatividade',
    purpose: 'Estimular ideias, expressão e construção coletiva usando recursos disponíveis.',
    estimatedTime: '25 a 35 minutos',
    blocks: [
      { name: 'Apresentação do tema', time: '5 min', guidance: 'Explique o tema e mostre que ideias diferentes podem contribuir.', lead: 'Pessoa que conduz' },
      { name: 'Geração de ideias', time: '5 a 10 min', guidance: 'Reúna sugestões oralmente ou por escrito, conforme os recursos e a preferência do grupo.', lead: 'Pessoa que registra' },
      { name: 'Criação em grupo', time: '10 a 15 min', guidance: 'Use a atividade selecionada ou uma proposta criativa do assistente para desenvolver uma ideia.', lead: 'Apoio aos grupos' },
      { name: 'Apresentação opcional e fechamento', time: '5 min', guidance: 'Quem desejar pode mostrar o resultado. Agradeça as contribuições e registre ideias para outro encontro.', lead: 'Pessoa que conduz' }
    ]
  }
};

export function ActivityMaterialsAssistant({ item }: { item: ActivityInput }) {
  const suggested = useMemo(() => suggestPack(item), [item]);
  const [chosen, setChosen] = useState<PackKey | 'auto'>('auto');
  const [position, setPosition] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [goal, setGoal] = useState('auto');
  const [timeAvailable, setTimeAvailable] = useState('any');
  const [groupSize, setGroupSize] = useState('any');
  const [resources, setResources] = useState('any');
  const [meetingTemplateKey, setMeetingTemplateKey] = useState<MeetingTemplateKey>('welcome');
  const [plannedDate, setPlannedDate] = useState('');
  const [plannedTitle, setPlannedTitle] = useState('Encontro do grupo');
  const [plannedActivities, setPlannedActivities] = useState<{ id: number; title: string; duration: string }[]>([]);
  const [plannerTasks, setPlannerTasks] = useState<{ id: number; title: string; responsible: string; done: boolean }[]>([
    { id: 1, title: 'Confirmar local e horário', responsible: 'Organização', done: false },
    { id: 2, title: 'Separar os materiais necessários', responsible: 'Equipe de apoio', done: false },
    { id: 3, title: 'Revisar as instruções da atividade', responsible: 'Pessoa que conduz', done: false }
  ]);
  const [newPlannerTask, setNewPlannerTask] = useState('');
  const [newTaskResponsible, setNewTaskResponsible] = useState('');
  const [savedMeetings, setSavedMeetings] = useState<{
    id: number;
    title: string;
    date: string;
    activities: { id: number; title: string; duration: string }[];
    tasks: { id: number; title: string; responsible: string; done: boolean }[];
  }[]>([]);
  const [expandedMeetingReports, setExpandedMeetingReports] = useState<number[]>([]);
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });

  const calendarCells = useMemo(() => {
    const firstDay = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), 1);
    const mondayOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 0).getDate();
    const cells = Array.from({ length: 42 }, (_, index) => {
      const day = index - mondayOffset + 1;
      if (day < 1 || day > daysInMonth) return null;
      const date = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), day);
      const key = [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(day).padStart(2, '0')].join('-');
      return { day, key };
    });
    return cells;
  }, [calendarMonth]);

  const datedMeetings = useMemo(() => savedMeetings
    .filter(meeting => /^\\d{4}-\\d{2}-\\d{2}$/.test(meeting.date))
    .map(meeting => {
      const [year, month, day] = meeting.date.split('-').map(Number);
      return { ...meeting, localDate: new Date(year, month - 1, day) };
    })
    .sort((a, b) => a.localDate.getTime() - b.localDate.getTime()), [savedMeetings]);
  const upcomingMeetings = datedMeetings.filter(meeting => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return meeting.localDate >= today;
  }).slice(0, 4);
  const totalTasks = savedMeetings.reduce((sum, meeting) => sum + meeting.tasks.length, 0);
  const completedTasks = savedMeetings.reduce((sum, meeting) => sum + meeting.tasks.filter(task => task.done).length, 0);
  const pastMeetings = datedMeetings.filter(meeting => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return meeting.localDate < today;
  });
  const activityUsage = useMemo(() => {
    const counts = new Map<string, number>();
    savedMeetings.forEach(meeting => meeting.activities.forEach(activity => {
      counts.set(activity.title, (counts.get(activity.title) || 0) + 1);
    }));
    return Array.from(counts.entries())
      .map(([title, count]) => ({ title, count }))
      .sort((a, b) => b.count - a.count || a.title.localeCompare(b.title, 'pt-BR'))
      .slice(0, 5);
  }, [savedMeetings]);
  const taskProgress = totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const contextualSuggestion = useMemo<PackKey>(() => {
    const byGoal: Record<string, PackKey> = {
      integration: 'integrationPrompts',
      cooperation: 'cooperationChallenges',
      reasoning: 'logicPuzzles',
      biblical: 'bibleDiscovery',
      creativity: 'creativePrompts',
      conversation: 'questions',
      movement: 'actions'
    };
    let key = goal === 'auto' ? suggested : (byGoal[goal] || suggested);
    if (resources === 'none' && key === 'drawingChallenges') key = 'creativePrompts';
    if (resources === 'none' && key === 'bibleDiscovery') key = 'faithPrompts';
    if (resources === 'paper' && key === 'actions') key = 'drawingChallenges';
    if (timeAvailable === 'short' && key === 'storyStarts') key = 'questions';
    if (groupSize === 'small' && key === 'eventChallenges') key = 'integrationPrompts';
    if (groupSize === 'large' && key === 'reflectionPrompts') key = 'teamChallenges';
    return key;
  }, [goal, groupSize, resources, suggested, timeAvailable]);

  const activeKey = chosen === 'auto' ? contextualSuggestion : chosen;
  const pack = packs[activeKey];
  const contextAdvice = [
    timeAvailable === 'short' ? 'Tempo curto: escolha uma rodada e explique em poucas frases.' : timeAvailable === 'medium' ? 'Tempo médio: reserve alguns minutos para instruções, atividade e fechamento.' : timeAvailable === 'long' ? 'Tempo maior: divida em etapas e inclua uma conversa final.' : '',
    groupSize === 'small' ? 'Grupo pequeno: priorize duplas ou uma roda de conversa.' : groupSize === 'large' ? 'Grupo grande: organize subgrupos e explique como todos podem participar.' : '',
    resources === 'none' ? 'Sem materiais: prefira propostas orais, de observação ou mímica.' : resources === 'paper' ? 'Com papel e caneta: você pode registrar ideias e respostas.' : resources === 'basic' ? 'Materiais simples: adapte usando objetos comuns que já estejam disponíveis.' : ''
  ].filter(Boolean).join(' ');
  const current = pack.items[position % pack.items.length];

  function changePack(key: PackKey | 'auto') {
    setChosen(key);
    setPosition(0);
    setFeedback('');
  }

  function nextMaterial() {
    setPosition(currentPosition => (currentPosition + 1) % pack.items.length);
    setFeedback('');
  }

  async function copyMaterial() {
    try {
      await navigator.clipboard.writeText(current);
      setFeedback('Material copiado. Você já pode compartilhar com o grupo.');
    } catch {
      setFeedback('Não foi possível copiar automaticamente. Selecione o texto para copiar.');
    }
  }

  async function copyPack() {
    try {
      await navigator.clipboard.writeText(pack.items.map((entry, index) => `${index + 1}. ${entry}`).join('\n'));
      setFeedback(`Os ${pack.items.length} materiais de ${pack.title.toLocaleLowerCase('pt-BR')} foram copiados.`);
    } catch {
      setFeedback('Não foi possível copiar automaticamente. Você pode copiar os itens individualmente.');
    }
  }

  const leaderSteps = item.steps?.filter(step => step.trim()) ?? [];
  const leaderGuide = [
    `ATIVIDADE: ${item.title}`,
    `OBJETIVO: ${item.objective || item.summary}`,
    `MATERIAIS: ${item.materials || 'Não informado; confira as instruções antes de começar.'}`,
    item.free ? `ALTERNATIVA: ${item.free}` : '',
    `PARTICIPANTES: ${item.people || 'Ajuste ao espaço e à dinâmica do grupo.'}`,
    `DURAÇÃO: ${item.duration || 'Defina conforme o ritmo do grupo.'}`,
    'ABERTURA: Explique o objetivo, apresente as regras com clareza e confirme se todos entenderam. A participação deve ser voluntária.',
    ...(leaderSteps.length ? leaderSteps.map((step, index) => `${index + 1}. ${step}`) : ['ETAPAS: Consulte a descrição da atividade e organize começo, desenvolvimento e encerramento antes de iniciar.']),
    'ENCERRAMENTO: Agradeça a participação e convide o grupo, sem obrigar ninguém, a compartilhar o que aprendeu ou percebeu.'
  ].filter(Boolean).join('\n');

  const preparationChecklist = [
    'Leia a descrição e confirme as regras antes do encontro.',
    'Confira se o espaço está livre e adequado à atividade.',
    item.materials?.trim() ? `Separe e teste os materiais: ${item.materials}` : 'Confirme se a atividade exige algum material.',
    item.free?.trim() ? `Deixe pronta a alternativa: ${item.free}` : 'Pense em uma versão simples caso algum recurso não esteja disponível.',
    'Combine quem explica as regras, quem acompanha o tempo e quem apoia os participantes, se houver equipe.',
    'Prepare uma adaptação para quem preferir observar ou participar de outra maneira.'
  ];
  const roleSuggestions = groupSize === 'large'
    ? ['Líder da explicação', 'Apoio aos subgrupos', 'Pessoa responsável pelo tempo', 'Acolhimento e dúvidas']
    : groupSize === 'small'
      ? ['Pessoa que explica e conduz', 'Pessoa que acompanha o tempo e ajuda quem precisar']
      : ['Quem conduz a atividade', 'Quem apoia e observa a participação'];
  const adaptationTips = [
    groupSize === 'large' ? 'Grupo grande: forme equipes menores, repita as instruções em cada grupo e combine um sinal para reunir todos.' : groupSize === 'small' ? 'Grupo pequeno: faça uma única roda ou duplas flexíveis; cada pessoa pode contribuir no próprio ritmo.' : 'Tamanho não definido: escolha entre roda, duplas ou pequenos grupos conforme o espaço.',
    resources === 'none' ? 'Sem materiais: use explicação oral, memória, conversa ou gestos; não dependa de objetos.' : resources === 'paper' ? 'Com papel e caneta: use-os para registrar ideias, sem tornar a escrita obrigatória.' : resources === 'basic' ? 'Com objetos simples: substitua itens específicos por materiais comuns e seguros já disponíveis.' : 'Recursos não definidos: confira o que realmente existe no local antes de iniciar.',
    timeAvailable === 'short' ? 'Pouco tempo: faça uma demonstração, uma rodada principal e um agradecimento breve.' : timeAvailable === 'long' ? 'Mais tempo: inclua demonstração, rodadas adicionais e conversa opcional no final.' : timeAvailable === 'medium' ? 'Tempo médio: reserve espaço para explicar, realizar a atividade e encerrar sem acelerar.' : 'Tempo não definido: combine um limite aproximado antes de começar e avise o grupo.'
  ];

  const selectedMeetingTemplate = meetingTemplates[meetingTemplateKey];
  const meetingTemplateText = [
    `MODELO DE ENCONTRO: ${selectedMeetingTemplate.title}`,
    `OBJETIVO: ${selectedMeetingTemplate.purpose}`,
    `DURAÇÃO ESTIMADA: ${selectedMeetingTemplate.estimatedTime}`,
    `ATIVIDADE DESTA PÁGINA: ${item.title}`,
    `MATERIAIS CADASTRADOS: ${item.materials?.trim() || 'Confira a descrição da atividade.'}`,
    '',
    ...selectedMeetingTemplate.blocks.flatMap((block, index) => [
      `${index + 1}. ${block.name} (${block.time})`,
      block.guidance,
      `Responsável sugerido: ${block.lead}`,
      ''
    ])
  ].join('\\n');

  async function copyMeetingTemplate() {
    try {
      await navigator.clipboard.writeText(meetingTemplateText);
      setFeedback('Modelo completo do encontro copiado.');
    } catch {
      setFeedback('Não foi possível copiar automaticamente. Você pode selecionar o modelo na tela.');
    }
  }

  const meetingAgenda = [
    { stage: '1. Recepção e preparação', time: 'Antes de começar', detail: 'Receba o grupo, apresente o objetivo do encontro e confira se o espaço está pronto.', materials: item.materials?.trim() || 'Nenhum material específico cadastrado; confira a descrição.', responsible: roleSuggestions[2] || roleSuggestions[0] },
    { stage: '2. Explicação e combinação', time: 'Breve introdução', detail: 'Explique as regras com linguagem simples, faça uma demonstração se necessário e confirme se todos compreenderam.', materials: 'Use somente os materiais já listados na atividade.', responsible: roleSuggestions[0] },
    { stage: '3. Realização da atividade', time: item.duration || 'Ajuste ao tempo disponível', detail: leaderSteps.length ? leaderSteps.map((step, index) => `${index + 1}. ${step}`).join(' | ') : 'Siga a descrição original da atividade. As etapas detalhadas ainda não estão cadastradas neste item.', materials: item.materials?.trim() || 'Consulte a descrição original antes de iniciar.', responsible: roleSuggestions[1] || roleSuggestions[0] },
    { stage: '4. Encerramento e acolhimento', time: 'Final do encontro', detail: 'Agradeça a participação e abra espaço para comentários voluntários. Combine os próximos passos, se houver.', materials: 'Não é necessário material adicional cadastrado.', responsible: roleSuggestions[roleSuggestions.length - 1] }
  ];

  const completeLeaderPlan = [
    leaderGuide,
    '',
    'PREPARAÇÃO ANTES DO ENCONTRO:',
    ...preparationChecklist.map((task, index) => `${index + 1}. ${task}`),
    '',
    'DIVISÃO DE FUNÇÕES SUGERIDA:',
    ...roleSuggestions.map((role, index) => `${index + 1}. ${role}`),
    '',
    'ADAPTAÇÕES:',
    ...adaptationTips.map((tip, index) => `${index + 1}. ${tip}`),
    '',
    'PROGRAMAÇÃO DO ENCONTRO:',
    ...meetingAgenda.flatMap(block => [block.stage, `Tempo: ${block.time}`, `Orientação: ${block.detail}`, `Materiais: ${block.materials}`, `Responsável sugerido: ${block.responsible}`, ''])
  ].join('\n');

  async function copyLeaderGuide() {
    try {
      await navigator.clipboard.writeText(completeLeaderPlan);
      setFeedback('Roteiro completo copiado para você consultar durante a atividade.');
    } catch {
      setFeedback('Não foi possível copiar automaticamente. Você pode selecionar o roteiro na tela.');
    }
  }

  function saveMeetingToAgenda() {
    const title = plannedTitle.trim();
    if (!title) {
      setFeedback('Dê um nome ao encontro antes de adicioná-lo à agenda.');
      return;
    }
    setSavedMeetings(current => [...current, {
      id: Date.now(),
      title,
      date: plannedDate,
      activities: plannedActivities.map(activity => ({ ...activity })),
      tasks: plannerTasks.map(task => ({ ...task }))
    }]);
    setFeedback('Encontro guardado na agenda desta sessão.');
  }

  function loadMeetingFromAgenda(meetingId: number) {
    const meeting = savedMeetings.find(entry => entry.id === meetingId);
    if (!meeting) return;
    setPlannedTitle(meeting.title);
    setPlannedDate(meeting.date);
    setPlannedActivities(meeting.activities.map(activity => ({ ...activity })));
    setPlannerTasks(meeting.tasks.map(task => ({ ...task })));
    setFeedback('Encontro carregado no planejador para edição.');
  }

  function removeMeetingFromAgenda(meetingId: number) {
    setSavedMeetings(current => current.filter(meeting => meeting.id !== meetingId));
  }

  function toggleMeetingReport(meetingId: number) {
    setExpandedMeetingReports(current => current.includes(meetingId)
      ? current.filter(id => id !== meetingId)
      : [...current, meetingId]);
  }

  function buildMeetingReport(meeting: {
    title: string;
    date: string;
    activities: { id: number; title: string; duration: string }[];
    tasks: { id: number; title: string; responsible: string; done: boolean }[];
  }) {
    const completed = meeting.tasks.filter(task => task.done).length;
    const progress = meeting.tasks.length ? Math.round((completed / meeting.tasks.length) * 100) : 0;
    const dateLabel = meeting.date
      ? new Date(`${meeting.date}T12:00:00`).toLocaleDateString('pt-BR')
      : 'A definir';
    return [
      `RELATÓRIO DO ENCONTRO: ${meeting.title}`,
      `Data prevista: ${dateLabel}`,
      '',
      'ATIVIDADES PLANEJADAS',
      ...(meeting.activities.length
        ? meeting.activities.map((activity, index) => `${index + 1}. ${activity.title} — duração sugerida: ${activity.duration}`)
        : ['Nenhuma atividade cadastrada.']),
      '',
      `TAREFAS E RESPONSÁVEIS — ${completed}/${meeting.tasks.length} concluídas (${progress}%)`,
      ...(meeting.tasks.length
        ? meeting.tasks.map(task => `[${task.done ? 'x' : ' '}] ${task.title} — Responsável: ${task.responsible.trim() || 'Não definido'}`)
        : ['Nenhuma tarefa cadastrada.']),
      '',
      'Relatório gerado pelo planejador local de encontros.'
    ].join(String.fromCharCode(10));
  }

  async function copyMeetingReport(meeting: {
    title: string;
    date: string;
    activities: { id: number; title: string; duration: string }[];
    tasks: { id: number; title: string; responsible: string; done: boolean }[];
  }) {
    try {
      await navigator.clipboard.writeText(buildMeetingReport(meeting));
      setFeedback(`Relatório de “${meeting.title}” copiado.`);
    } catch {
      setFeedback('Não foi possível copiar o relatório automaticamente.');
    }
  }

  async function copyMeetingAgenda() {
    const agendaText = savedMeetings.map((meeting, index) => [
      `${index + 1}. ${meeting.title}`,
      `Data: ${meeting.date || 'A definir'}`,
      'Atividades:',
      ...(meeting.activities.length
        ? meeting.activities.map((activity, activityIndex) => `  ${activityIndex + 1}. ${activity.title} — ${activity.duration}`)
        : ['  Nenhuma atividade adicionada']),
      'Tarefas:',
      ...(meeting.tasks.length
        ? meeting.tasks.map(task => `  [${task.done ? 'x' : ' '}] ${task.title} — ${task.responsible}`)
        : ['  Nenhuma tarefa cadastrada']),
      ''
    ].join(String.fromCharCode(10))).join(String.fromCharCode(10));
    try {
      await navigator.clipboard.writeText(agendaText);
      setFeedback('Agenda de encontros copiada.');
    } catch {
      setFeedback('Não foi possível copiar automaticamente a agenda.');
    }
  }

  function addCurrentActivityToPlan() {
    setPlannedActivities(current => [...current, {
      id: Date.now(),
      title: item.title,
      duration: item.duration || 'A definir'
    }]);
    setFeedback('Atividade adicionada à sequência do encontro.');
  }

  function addPlannerTask() {
    const title = newPlannerTask.trim();
    if (!title) return;
    setPlannerTasks(current => [...current, {
      id: Date.now(),
      title,
      responsible: newTaskResponsible.trim() || 'A definir',
      done: false
    }]);
    setNewPlannerTask('');
    setNewTaskResponsible('');
  }

  function togglePlannerTask(taskId: number) {
    setPlannerTasks(current => current.map(task =>
      task.id === taskId ? { ...task, done: !task.done } : task
    ));
  }

  function updatePlannerTaskResponsible(taskId: number, responsible: string) {
    setPlannerTasks(current => current.map(task =>
      task.id === taskId ? { ...task, responsible } : task
    ));
  }

  function removePlannerTask(taskId: number) {
    setPlannerTasks(current => current.filter(task => task.id !== taskId));
  }

  return (
    <section className="my-6 overflow-hidden rounded-2xl border border-sky-200/20 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-slate-100 shadow-lg">
      <div className="border-b border-white/10 bg-white/[0.04] p-4 sm:p-5">
        <div className="flex items-center gap-2 text-sky-200"><Sparkles size={18}/><span className="text-[10px] font-black tracking-[.18em]">ASSISTENTE DE MATERIAIS</span></div>
        <h2 className="mt-2 text-lg font-black text-white">Prepare esta brincadeira sem improvisar tudo</h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-300">Materiais prontos para o líder usar, adaptar e compartilhar. A sugestão considera a atividade e os filtros escolhidos: <strong className="text-sky-100">{packs[contextualSuggestion].title}</strong>.</p>
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <MeetingBuilder packs={packs} currentActivity={item} />
        <div className="grid gap-3 rounded-xl border border-sky-200/15 bg-white/[0.04] p-3 sm:grid-cols-2">
          <label className="text-[10px] font-bold text-slate-200">Objetivo da atividade
            <select value={goal} onChange={event => { setGoal(event.target.value); setChosen('auto'); setPosition(0); }} className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white">
              <option value="auto">Deixar o assistente sugerir</option><option value="integration">Integração e acolhimento</option><option value="cooperation">Cooperação e equipe</option><option value="reasoning">Raciocínio e lógica</option><option value="biblical">Aprendizado bíblico</option><option value="creativity">Criatividade</option><option value="conversation">Conversa e perguntas</option><option value="movement">Mímica e movimento leve</option>
            </select>
          </label>
          <label className="text-[10px] font-bold text-slate-200">Tempo disponível
            <select value={timeAvailable} onChange={event => { setTimeAvailable(event.target.value); setChosen('auto'); setPosition(0); }} className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white">
              <option value="any">Não definido</option><option value="short">Até 10 minutos</option><option value="medium">10 a 20 minutos</option><option value="long">Mais de 20 minutos</option>
            </select>
          </label>
          <label className="text-[10px] font-bold text-slate-200">Tamanho do grupo
            <select value={groupSize} onChange={event => { setGroupSize(event.target.value); setChosen('auto'); setPosition(0); }} className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white">
              <option value="any">Não definido</option><option value="small">Até 8 pessoas</option><option value="medium">9 a 20 pessoas</option><option value="large">Mais de 20 pessoas</option>
            </select>
          </label>
          <label className="text-[10px] font-bold text-slate-200">Materiais disponíveis
            <select value={resources} onChange={event => { setResources(event.target.value); setChosen('auto'); setPosition(0); }} className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white">
              <option value="any">Qualquer recurso</option><option value="none">Nenhum material</option><option value="basic">Objetos simples</option><option value="paper">Papel e caneta</option>
            </select>
          </label>
          {contextAdvice && <p className="text-[10px] leading-relaxed text-sky-100 sm:col-span-2">{contextAdvice}</p>}
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => changePack('auto')} className={`rounded-full border px-3 py-2 text-[10px] font-bold ${chosen === 'auto' ? 'border-sky-200 bg-sky-200 text-slate-950' : 'border-white/15 bg-white/5 text-slate-200'}`}>Sugestão automática</button>
          {packLabels.map(({key,label,icon:Icon}) => <button key={key} type="button" onClick={() => changePack(key)} className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-[10px] font-bold ${activeKey === key && chosen !== 'auto' ? 'border-sky-200 bg-sky-200 text-slate-950' : 'border-white/15 bg-white/5 text-slate-200'}`}><Icon size={13}/>{label}</button>)}
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 sm:p-4">
          <p className="text-[10px] font-black tracking-wider text-sky-200">MATERIAIS DESTA ATIVIDADE</p>
          <p className="mt-2 text-xs leading-relaxed text-white">{item.materials?.trim() || 'Confira os passos da atividade e separe apenas o que for necessário.'}</p>
          {item.free?.trim() && <><p className="mt-3 text-[9px] font-black tracking-wider text-emerald-200">ALTERNATIVA SEM CUSTO</p><p className="mt-1 text-xs leading-relaxed text-slate-300">{item.free}</p></>}
          {(item.people || item.duration) && <div className="mt-3 flex flex-wrap gap-2">{item.people && <span className="rounded-full bg-white/10 px-2.5 py-1 text-[9px] font-semibold text-slate-300">Grupo: {item.people}</span>}{item.duration && <span className="rounded-full bg-white/10 px-2.5 py-1 text-[9px] font-semibold text-slate-300">Duração: {item.duration}</span>}</div>}
        </div>
        <div className="rounded-xl border border-sky-200/20 bg-slate-950/65 p-4">
          <div className="flex items-center justify-between gap-3"><div><p className="text-[9px] font-black tracking-widest text-sky-200">{pack.title.toLocaleUpperCase('pt-BR')}</p><p className="mt-1 text-[10px] text-slate-400">{pack.description}</p></div><span className="shrink-0 rounded-full bg-white/10 px-2 py-1 text-[9px] font-bold text-slate-300">{position + 1}/{pack.items.length}</span></div>
          <p className="my-5 text-base font-semibold leading-relaxed text-white sm:text-lg" aria-live="polite">{current}</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={nextMaterial} className="inline-flex items-center gap-2 rounded-lg bg-sky-200 px-3 py-2.5 text-[10px] font-black text-slate-950"><Shuffle size={14}/>Próximo material</button>
            <button type="button" onClick={copyMaterial} className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-3 py-2.5 text-[10px] font-bold text-white"><Copy size={14}/>Copiar este</button>
            <button type="button" onClick={copyPack} className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-3 py-2.5 text-[10px] font-bold text-white"><Copy size={14}/>Copiar todos ({pack.items.length})</button>
          </div>
          {feedback && <p className="mt-3 text-[10px] text-emerald-200" role="status">{feedback}</p>}
        </div>
        <div className="rounded-xl border border-sky-200/20 bg-sky-950/35 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-black tracking-widest text-sky-200">ROTEIRO DE CONDUÇÃO</p>
              <p className="mt-1 text-[10px] text-slate-300">Um guia simples para preparar e conduzir esta atividade.</p>
            </div>
            <button type="button" onClick={copyLeaderGuide} className="inline-flex items-center gap-2 rounded-lg border border-sky-200/30 bg-sky-200/10 px-3 py-2 text-[10px] font-bold text-sky-100"><Copy size={13}/>Copiar roteiro</button>
          </div>
          <div className="mt-3 space-y-3">
            <div><p className="text-[9px] font-black tracking-wider text-sky-200">OBJETIVO</p><p className="mt-1 text-xs leading-relaxed text-white">{item.objective || item.summary}</p></div>
            <div><p className="text-[9px] font-black tracking-wider text-sky-200">ABERTURA SUGERIDA</p><p className="mt-1 text-xs leading-relaxed text-slate-200">“Vamos realizar uma atividade com o objetivo de {item.objective || item.summary}. Primeiro vou explicar as regras; se alguma parte não ficar clara, podemos revisar juntos.”</p></div>
            <div>
              <p className="text-[9px] font-black tracking-wider text-sky-200">ETAPAS DA ATIVIDADE</p>
              {leaderSteps.length > 0 ? <ol className="mt-2 space-y-2">{leaderSteps.map((step, index) => <li key={index} className="flex gap-2 text-xs leading-relaxed text-slate-200"><span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-200/15 text-[10px] font-black text-sky-100">{index + 1}</span><span>{step}</span></li>)}</ol> : <p className="mt-1 text-xs leading-relaxed text-slate-300">As etapas detalhadas não estão cadastradas nesta atividade. Consulte a descrição original e confirme a sequência antes de conduzir.</p>}
            </div>
            <div><p className="text-[9px] font-black tracking-wider text-sky-200">ENCERRAMENTO SUGERIDO</p><p className="mt-1 text-xs leading-relaxed text-slate-200">Agradeça a participação. Se o grupo desejar, abra espaço para uma breve reflexão: “O que podemos levar desta atividade para nosso próximo encontro?”</p></div>
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
          <p className="text-[10px] font-black tracking-widest text-sky-200">PREPARAÇÃO ANTES DO ENCONTRO</p>
          <ul className="mt-3 space-y-2">
            {preparationChecklist.map((task, index) => <li key={index} className="flex gap-2 text-xs leading-relaxed text-slate-200"><span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border border-sky-200/40 text-[9px] text-sky-100">✓</span><span>{task}</span></li>)}
          </ul>
          <div className="mt-4 border-t border-white/10 pt-3">
            <p className="text-[9px] font-black tracking-wider text-sky-200">DIVISÃO DE FUNÇÕES SUGERIDA</p>
            <ul className="mt-2 grid gap-2 sm:grid-cols-2">{roleSuggestions.map((role, index) => <li key={role} className="rounded-lg bg-white/[0.04] px-3 py-2 text-[10px] text-slate-200"><span className="mr-2 font-black text-sky-200">{index + 1}.</span>{role}</li>)}</ul>
            <p className="mt-2 text-[9px] text-slate-400">Em equipes pequenas, uma pessoa pode acumular funções. Ajuste conforme a disponibilidade dos voluntários.</p>
          </div>
          <div className="mt-4 border-t border-white/10 pt-3">
            <p className="text-[9px] font-black tracking-wider text-sky-200">ADAPTAÇÕES PARA ESTE ENCONTRO</p>
            <ul className="mt-2 space-y-2">{adaptationTips.map((tip, index) => <li key={index} className="flex gap-2 text-[10px] leading-relaxed text-slate-300"><span className="text-sky-200">•</span><span>{tip}</span></li>)}</ul>
          </div>
        </div>
        <div className="rounded-xl border border-sky-200/20 bg-indigo-950/45 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div><p className="text-[10px] font-black tracking-widest text-sky-200">PROGRAMAÇÃO DO ENCONTRO</p><p className="mt-1 text-[10px] text-slate-300">Uma sequência sugerida e ajustável à realidade do grupo.</p></div>
            <span className="rounded-full bg-white/10 px-2 py-1 text-[9px] font-bold text-slate-300">4 etapas</span>
          </div>
          <ol className="mt-3 space-y-3">
            {meetingAgenda.map(block => (
              <li key={block.stage} className="rounded-lg border border-white/10 bg-white/[0.04] p-3">
                <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-xs font-bold text-white">{block.stage}</p><span className="rounded-full bg-sky-200/10 px-2 py-1 text-[9px] text-sky-100">{block.time}</span></div>
                <p className="mt-2 text-[10px] leading-relaxed text-slate-200">{block.detail}</p>
                <p className="mt-2 text-[9px] leading-relaxed text-slate-400"><strong className="text-sky-100">Materiais:</strong> {block.materials}</p>
                <p className="mt-1 text-[9px] text-slate-400"><strong className="text-sky-100">Responsável sugerido:</strong> {block.responsible}</p>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-[9px] leading-relaxed text-slate-400">Os tempos são referências flexíveis, não uma regra fixa. Ajuste a programação ao tempo real, ao espaço e ao ritmo dos participantes.</p>
        </div>
        <div className="rounded-xl border border-sky-200/20 bg-slate-950/55 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div><p className="text-[10px] font-black tracking-widest text-sky-200">MODELOS COMPLETOS DE ENCONTRO</p><p className="mt-1 text-[10px] text-slate-300">Escolha um tema e adapte a programação ao seu grupo.</p></div>
            <button type="button" onClick={copyMeetingTemplate} className="inline-flex items-center gap-2 rounded-lg border border-sky-200/30 bg-sky-200/10 px-3 py-2 text-[10px] font-bold text-sky-100"><Copy size={13}/>Copiar encontro</button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {([
              ['welcome', 'Acolhimento'],
              ['teamwork', 'Cooperação'],
              ['bible', 'Estudo bíblico'],
              ['creative', 'Criatividade']
            ] as [MeetingTemplateKey, string][]).map(([key, label]) => (
              <button key={key} type="button" onClick={() => setMeetingTemplateKey(key)} className={`rounded-full border px-3 py-2 text-[10px] font-bold ${meetingTemplateKey === key ? 'border-sky-200 bg-sky-200 text-slate-950' : 'border-white/15 bg-white/5 text-slate-200'}`}>{label}</button>
            ))}
          </div>
          <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-sm font-black text-white">{selectedMeetingTemplate.title}</p><span className="rounded-full bg-white/10 px-2 py-1 text-[9px] text-slate-300">{selectedMeetingTemplate.estimatedTime}</span></div>
            <p className="mt-2 text-[10px] leading-relaxed text-slate-300">{selectedMeetingTemplate.purpose}</p>
            <p className="mt-2 text-[9px] text-sky-100">Atividade vinculada: {item.title}</p>
          </div>
          <ol className="mt-3 space-y-2">
            {selectedMeetingTemplate.blocks.map((block, index) => (
              <li key={block.name} className="flex gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-200/15 text-[10px] font-black text-sky-100">{index + 1}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-xs font-bold text-white">{block.name}</p><span className="text-[9px] text-sky-100">{block.time}</span></div>
                  <p className="mt-1 text-[10px] leading-relaxed text-slate-300">{block.guidance}</p>
                  <p className="mt-1 text-[9px] text-slate-400">Responsável sugerido: {block.lead}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-[9px] leading-relaxed text-slate-400">Modelo flexível: os tempos são estimativas. Confira os materiais e as instruções da atividade vinculada; substitua-a se não combinar com o tema.</p>
        </div>
        <div className="rounded-xl border border-sky-200/20 bg-slate-950/55 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-black tracking-widest text-sky-200">PLANEJADOR DO ENCONTRO</p>
              <p className="mt-1 text-[10px] text-slate-300">Organize a data, a sequência de atividades e as responsabilidades da equipe.</p>
            </div>
            <span className="rounded-full bg-white/10 px-2 py-1 text-[9px] text-slate-300">Planejamento local</span>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label className="text-[10px] font-bold text-slate-200">Nome do encontro
              <input value={plannedTitle} onChange={event => setPlannedTitle(event.target.value)} className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white" placeholder="Ex.: Encontro de sábado"/>
            </label>
            <label className="text-[10px] font-bold text-slate-200">Data prevista
              <input type="date" value={plannedDate} onChange={event => setPlannedDate(event.target.value)} className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"/>
            </label>
          </div>
          <div className="mt-4 rounded-lg border border-white/10 bg-white/[0.035] p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold text-white">Sequência de atividades</p>
              <button type="button" onClick={addCurrentActivityToPlan} className="rounded-lg bg-sky-200 px-3 py-2 text-[10px] font-black text-slate-950">+ Adicionar atividade desta página</button>
            </div>
            {plannedActivities.length ? (
              <ol className="mt-3 space-y-2">
                {plannedActivities.map((activity, index) => (
                  <li key={activity.id} className="flex items-center gap-2 rounded-lg bg-white/[0.05] p-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-200/15 text-[10px] font-black text-sky-100">{index + 1}</span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold text-white">{activity.title}</p>
                      <p className="text-[9px] text-slate-400">Duração sugerida: {activity.duration}</p>
                    </div>
                    <button type="button" onClick={() => setPlannedActivities(current => current.filter(entry => entry.id !== activity.id))} className="rounded px-2 py-1 text-[10px] text-rose-200" aria-label={`Remover ${activity.title}`}>Remover</button>
                  </li>
                ))}
              </ol>
            ) : <p className="mt-2 text-[10px] text-slate-400">Adicione a atividade desta página para começar a montar a ordem do encontro.</p>}
          </div>
          <div className="mt-4 rounded-lg border border-white/10 bg-white/[0.035] p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold text-white">Tarefas e responsáveis</p>
              <span className="text-[9px] text-slate-400">{plannerTasks.filter(task => task.done).length}/{plannerTasks.length} concluídas</span>
            </div>
            <div className="mt-3 space-y-2">
              {plannerTasks.map(task => (
                <div key={task.id} className="grid gap-2 rounded-lg bg-white/[0.05] p-2 sm:grid-cols-[minmax(0,1fr)_minmax(120px,0.7fr)_auto] sm:items-center">
                  <label className="flex min-w-0 items-center gap-2 text-[10px] text-slate-200">
                    <input type="checkbox" checked={task.done} onChange={() => togglePlannerTask(task.id)} className="h-4 w-4 accent-sky-200"/>
                    <span className={task.done ? 'text-slate-500 line-through' : ''}>{task.title}</span>
                  </label>
                  <input value={task.responsible} onChange={event => updatePlannerTaskResponsible(task.id, event.target.value)} aria-label={`Responsável por ${task.title}`} className="w-full rounded-md border border-white/10 bg-slate-900 px-2 py-1.5 text-[10px] text-white" placeholder="Responsável"/>
                  <button type="button" onClick={() => removePlannerTask(task.id)} className="justify-self-start rounded px-2 py-1 text-[9px] text-rose-200">Excluir</button>
                </div>
              ))}
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(120px,0.7fr)_auto]">
              <input value={newPlannerTask} onChange={event => setNewPlannerTask(event.target.value)} onKeyDown={event => { if (event.key === 'Enter') addPlannerTask(); }} className="w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-[10px] text-white" placeholder="Nova tarefa"/>
              <input value={newTaskResponsible} onChange={event => setNewTaskResponsible(event.target.value)} onKeyDown={event => { if (event.key === 'Enter') addPlannerTask(); }} className="w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-[10px] text-white" placeholder="Responsável (opcional)"/>
              <button type="button" onClick={addPlannerTask} disabled={!newPlannerTask.trim()} className="rounded-lg border border-sky-200/30 bg-sky-200/10 px-3 py-2 text-[10px] font-bold text-sky-100 disabled:cursor-not-allowed disabled:opacity-40">Adicionar tarefa</button>
            </div>
          </div>
          <div className="mt-4 rounded-lg border border-sky-200/20 bg-sky-950/30 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-white">Agenda de encontros</p>
                <p className="mt-1 text-[9px] text-slate-400">Guarde versões de vários encontros nesta sessão.</p>
              </div>
              <button type="button" onClick={saveMeetingToAgenda} className="rounded-lg bg-sky-200 px-3 py-2 text-[10px] font-black text-slate-950">Guardar encontro na agenda</button>
            </div>
            {savedMeetings.length > 0 && (
              <div className="mt-4 rounded-xl border border-white/10 bg-slate-950/45 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div><p className="text-xs font-bold text-white">Painel geral de encontros</p><p className="mt-1 text-[9px] text-slate-400">Calendário, próximos compromissos e andamento das tarefas guardadas nesta sessão.</p></div>
                  <div className="rounded-lg bg-white/[0.06] px-3 py-2 text-[9px] text-slate-200">{completedTasks}/{totalTasks} tarefas concluídas</div>
                </div>
                <div className="mt-3 grid gap-3 lg:grid-cols-[1.15fr_0.85fr]">
                  <div className="rounded-lg border border-white/10 bg-white/[0.025] p-3">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <button type="button" onClick={() => setCalendarMonth(current => new Date(current.getFullYear(), current.getMonth() - 1, 1))} className="rounded-md border border-white/10 px-2 py-1 text-xs text-slate-200" aria-label="Mês anterior">‹</button>
                      <p className="text-[11px] font-bold capitalize text-sky-100">{calendarMonth.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}</p>
                      <button type="button" onClick={() => setCalendarMonth(current => new Date(current.getFullYear(), current.getMonth() + 1, 1))} className="rounded-md border border-white/10 px-2 py-1 text-xs text-slate-200" aria-label="Próximo mês">›</button>
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center">
                      {['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map((day, index) => <span key={index} className="py-1 text-[9px] font-bold text-slate-500">{day}</span>)}
                      {calendarCells.map((cell, index) => {
                        const count = cell ? datedMeetings.filter(meeting => meeting.date === cell.key).length : 0;
                        return <div key={index} className={`relative flex min-h-8 items-center justify-center rounded-md text-[10px] ${cell ? 'bg-white/[0.035] text-slate-200' : 'text-transparent'}`}>
                          {cell?.day ?? ' '}
                          {count > 0 && <span className="absolute bottom-1 h-1 w-1 rounded-full bg-sky-200" title={`${count} encontro(s)`}/>}
                        </div>;
                      })}
                    </div>
                    <p className="mt-2 text-[9px] text-slate-500">Ponto azul indica dia com encontro planejado.</p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/[0.025] p-3">
                    <p className="text-[10px] font-bold text-white">Próximos compromissos</p>
                    {upcomingMeetings.length ? <ol className="mt-2 space-y-2">
                      {upcomingMeetings.map(meeting => <li key={meeting.id} className="rounded-md bg-white/[0.045] p-2">
                        <p className="text-[10px] font-semibold text-slate-100">{meeting.title}</p>
                        <p className="mt-1 text-[9px] text-sky-100">{meeting.localDate.toLocaleDateString('pt-BR')}</p>
                        <p className="mt-1 text-[9px] text-slate-400">{meeting.activities.length} atividade(s) · {meeting.tasks.filter(task => task.done).length}/{meeting.tasks.length} tarefas concluídas</p>
                      </li>)}
                    </ol> : <p className="mt-2 text-[9px] leading-relaxed text-slate-400">Nenhum compromisso futuro com data definida. Adicione uma data ao planejar um encontro.</p>}
                  </div>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-label="Progresso das tarefas dos encontros" aria-valuemin={0} aria-valuemax={totalTasks} aria-valuenow={completedTasks}>
                  <div className="h-full rounded-full bg-sky-200 transition-all" style={{ width: totalTasks ? `${(completedTasks / totalTasks) * 100}%` : '0%' }}/>
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-lg bg-white/[0.045] p-3"><p className="text-[9px] font-bold text-slate-400">ENCONTROS NA AGENDA</p><p className="mt-1 text-xl font-black text-white">{savedMeetings.length}</p><p className="text-[9px] text-slate-500">{datedMeetings.length} com data definida</p></div>
                  <div className="rounded-lg bg-white/[0.045] p-3"><p className="text-[9px] font-bold text-slate-400">HISTÓRICO COM DATA</p><p className="mt-1 text-xl font-black text-white">{pastMeetings.length}</p><p className="text-[9px] text-slate-500">Encontros com data anterior a hoje</p></div>
                  <div className="rounded-lg bg-white/[0.045] p-3"><p className="text-[9px] font-bold text-slate-400">TAREFAS CONCLUÍDAS</p><p className="mt-1 text-xl font-black text-white">{taskProgress}%</p><p className="text-[9px] text-slate-500">{completedTasks} de {totalTasks}</p></div>
                </div>
                <div className="mt-3 rounded-lg border border-white/10 bg-white/[0.025] p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-[10px] font-bold text-white">Atividades mais utilizadas</p><span className="text-[9px] text-slate-500">Com base nos encontros guardados</span></div>
                  {activityUsage.length ? <ol className="mt-2 space-y-2">
                    {activityUsage.map((activity, index) => <li key={activity.title} className="flex items-center gap-2">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-200/10 text-[9px] font-bold text-sky-100">{index + 1}</span>
                      <span className="min-w-0 flex-1 truncate text-[10px] text-slate-200">{activity.title}</span>
                      <span className="text-[9px] text-slate-400">{activity.count} uso(s)</span>
                    </li>)}
                  </ol> : <p className="mt-2 text-[9px] text-slate-400">Adicione atividades aos encontros para formar este resumo.</p>}
                </div>
              </div>
            )}
            {savedMeetings.length > 0 ? (
              <>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[9px] text-slate-400">{savedMeetings.length} encontro(s) nesta sessão</span>
                  <button type="button" onClick={copyMeetingAgenda} className="rounded-lg border border-white/15 px-3 py-1.5 text-[9px] font-bold text-sky-100">Copiar agenda completa</button>
                </div>
                <ol className="mt-2 space-y-2">
                  {savedMeetings.map((meeting, index) => (
                    <li key={meeting.id} className="rounded-lg border border-white/10 bg-white/[0.04] p-3">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[11px] font-bold text-white">{index + 1}. {meeting.title}</p>
                          <p className="mt-1 text-[9px] text-slate-400">Data: {meeting.date || 'A definir'} · {meeting.activities.length} atividade(s) · {meeting.tasks.filter(task => task.done).length}/{meeting.tasks.length} tarefa(s) concluída(s)</p>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          <button type="button" onClick={() => toggleMeetingReport(meeting.id)} aria-expanded={expandedMeetingReports.includes(meeting.id)} className="rounded-md border border-white/15 px-2 py-1 text-[9px] font-bold text-slate-200">{expandedMeetingReports.includes(meeting.id) ? 'Ocultar relatório' : 'Ver relatório'}</button>
                          <button type="button" onClick={() => copyMeetingReport(meeting)} className="rounded-md border border-sky-200/20 px-2 py-1 text-[9px] font-bold text-sky-100">Copiar relatório</button>
                          <button type="button" onClick={() => loadMeetingFromAgenda(meeting.id)} className="rounded-md border border-sky-200/20 px-2 py-1 text-[9px] font-bold text-sky-100">Carregar para editar</button>
                          <button type="button" onClick={() => removeMeetingFromAgenda(meeting.id)} className="rounded-md px-2 py-1 text-[9px] text-rose-200">Remover</button>
                        </div>
                      </div>
                      {expandedMeetingReports.includes(meeting.id) && (
                        <div className="mt-3 space-y-3 rounded-lg border border-sky-200/15 bg-slate-950/45 p-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-[10px] font-black tracking-wide text-sky-100">RELATÓRIO DO ENCONTRO</p>
                            <span className="text-[9px] text-slate-400">{meeting.tasks.filter(task => task.done).length}/{meeting.tasks.length} tarefas concluídas</span>
                          </div>
                          <div>
                            <p className="text-[9px] font-bold text-slate-300">ATIVIDADES E DURAÇÕES</p>
                            {meeting.activities.length ? <ol className="mt-2 space-y-1">
                              {meeting.activities.map((activity, activityIndex) => <li key={activity.id} className="text-[10px] text-slate-200">{activityIndex + 1}. {activity.title} <span className="text-slate-400">— {activity.duration}</span></li>)}
                            </ol> : <p className="mt-1 text-[9px] text-slate-400">Nenhuma atividade cadastrada.</p>}
                          </div>
                          <div>
                            <p className="text-[9px] font-bold text-slate-300">TAREFAS E RESPONSÁVEIS</p>
                            {meeting.tasks.length ? <ul className="mt-2 space-y-2">
                              {meeting.tasks.map(task => <li key={task.id} className="flex items-start gap-2 text-[10px]">
                                <span className={task.done ? 'text-emerald-300' : 'text-amber-200'}>{task.done ? '✓' : '○'}</span>
                                <span className="min-w-0 flex-1 text-slate-200">{task.title}<span className="block text-[9px] text-slate-400">Responsável: {task.responsible.trim() || 'Não definido'}</span></span>
                                <span className="text-[9px] text-slate-400">{task.done ? 'Concluída' : 'Pendente'}</span>
                              </li>)}
                            </ul> : <p className="mt-1 text-[9px] text-slate-400">Nenhuma tarefa cadastrada.</p>}
                          </div>
                          <div className="h-1.5 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-label={`Progresso das tarefas de ${meeting.title}`} aria-valuemin={0} aria-valuemax={meeting.tasks.length} aria-valuenow={meeting.tasks.filter(task => task.done).length}>
                            <div className="h-full rounded-full bg-sky-200" style={{ width: meeting.tasks.length ? `${(meeting.tasks.filter(task => task.done).length / meeting.tasks.length) * 100}%` : '0%' }}/>
                          </div>
                        </div>
                      )}
                    </li>
                  ))}
                </ol>
              </>
            ) : <p className="mt-2 text-[10px] text-slate-400">Nenhum encontro guardado ainda. Monte os dados acima e toque em “Guardar encontro na agenda”.</p>}
          </div>
          <p className="mt-3 text-[9px] leading-relaxed text-slate-400">Este planejamento funciona nesta tela e ainda não é salvo em banco de dados. Ao atualizar ou sair da página, as alterações podem ser perdidas. Não há sincronização entre dispositivos nesta etapa.</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
          <p className="text-[10px] font-black text-amber-200">DICA PARA O LÍDER</p>
          <p className="mt-1 text-[10px] leading-relaxed text-slate-300">Leia as instruções da brincadeira antes de começar. Escolha materiais adequados à idade e ao tamanho do grupo, explique que qualquer pessoa pode passar a vez e adapte o ritmo para que todos participem com tranquilidade.</p>
        </div>
        <p className="text-[9px] leading-relaxed text-slate-500">Assistente local com sugestões por objetivo, tempo, tamanho do grupo e recursos disponíveis. Não usa um modelo externo de IA nem envia dados para serviços externos.</p>
      </div>
    </section>
  );
}
