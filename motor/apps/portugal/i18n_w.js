// ================= TRADUÇÃO DA INTERFACE (inglês) =================
// O texto gerado pelas perguntas já vem na língua certa (TT). Aqui traduz-se o texto fixo da interface:
// primeiro frases inteiras, depois expressões dentro de frases (mais compridas primeiro) e padrões com números.
(function(){
let L=qLang(QAPP);
if(L!=='en')return;
document.documentElement.lang='en';
const X={
'Jogadores no mundo':'Players in the world','Perguntas respondidas':'Questions answered','As minhas perguntas':'My questions','Certas':'Right','Sucesso':'Success','Começar':'Start','Temas':'Topics','Limpar tudo':'Clear all','Selecionar tudo':'Select all','Novo jogo':'New game','Todos os quizzes':'All quizzes','Enciclopédia':'Encyclopedia','Missões':'Quests','Conquistas':'Achievements','pistas':'hints','baús':'chests','ranking':'ranking','estrelas':'stars','peças':'pieces','medalhas':'medals','por escolher':'to choose','Tempo':'Time','Pergunta':'Question','Reportar':'Report','Info':'Info','Terminar':'Finish','Sair':'Quit','Pontos':'Points','Escolhe um':'Pick one','Voltar':'Back','Bónus':'Bonus',
'Jogar':'Play','Outros quizzes':'Other quizzes','Voltar aos temas':'Back to topics','Dificuldade':'Difficulty','Nos temas com ▼ toca no nome para ver todos os conjuntos.':'For topics with ▼, tap the name to see all their sets.','Rankings':'Rankings','Definições':'Settings','Ajuda':'Help','Menu':'Menu','Voltar':'Back','Sair':'Quit','Continuar':'Continue','Seguinte':'Next','Anterior':'Previous','Instalar':'Install','Mudar':'Change','Perfil':'Profile','Loja':'Shop','Missões':'Quests','Conquistas':'Achievements','Enciclopédia':'Encyclopedia','Conjuntos':'Sets','Conjunto':'Set','Novo jogo':'New game','Treino':'Training','Treinar erros':'Practise mistakes','Saltar treino':'Skip training','Bónus':'Bonus','Bónus ×3':'Bonus ×3','Baús':'Chests','Pistas':'Hints','Puzzle':'Puzzle','Memória':'Memory','Jogo de memória':'Memory game','Jogo terminado':'Game over','Esta semana':'This week','Nível':'Level','Nível:':'Level:','XP':'XP','Aspeto':'Appearance','Auto':'Auto','Claro':'Light','Escuro':'Dark','Língua':'Language','Apagar progresso':'Delete progress','Nome no ranking':'Ranking name','Conjuntos de perguntas':'Question sets','Níveis dos conjuntos':'Set levels','Peças do puzzle':'Puzzle pieces','Procurar…':'Search…','Enviar sugestão ou erro':'Send a suggestion or report an error','Geografia':'World','do Mundo':'Geography','Missões e conquistas':'Quests and achievements','Bandeira':'Flag','Brasão':'Coat of arms','Brasões':'Coats of arms','Bandeiras':'Flags',
'Encontra os 50 pares. Quanto mais depressa acabares, mais caixas escolhes no fim.':'Find the 50 pairs. The faster you finish, the more boxes you pick at the end.',
'(sem resposta)':'(no answer)','A tua posição':'Your position','Abrir baú':'Open chest','Os baús não se abrem: juntam-se para jogar o jogo de memória (100 baús) ou trocar por pistas na loja. Ganham-se no bónus e nas missões.':'Chests are not opened: collect them to play the memory game (100 chests) or trade them for hints in the shop. You earn them in bonuses and missions.','Tens ':'You have ','Baús':'Chests','Abrir prémios':'Open rewards','Agora não':'Not now','Ainda ninguém. Sê o primeiro!':'Nobody yet. Be the first!','Ainda não completaste nenhum puzzle.':"You haven't completed any puzzle yet.",'Ainda não confirmaste o email.':"You haven't confirmed your email yet.",'Ainda sem nome':'No name yet','Baú aberto!':'Chest opened!','Bónus diário':'Daily bonus','Criar perfil e entrar no ranking':'Create a profile and join the ranking','Experiência':'Experience','Tesouro':'Treasure','Treinador':'Trainer','Explorador':'Explorer','Viajante':'Traveller','Professor':'Teacher','Desafiante':'Challenger','Aventureiro':'Adventurer','Caçador de tesouros':'Treasure hunter','Assistente':'Assistant',
'Vexilologista':'Vexillologist','Cidadão':'Citizen','Cartógrafo':'Cartographer','Marinheiro':'Sailor','Montanhista':'Mountaineer','Demógrafo':'Demographer','Arquiteto':'Architect','Naturalista':'Naturalist',
'Missão diária':'Daily quest','Prémio da memória':'Memory reward','Prémio do puzzle':'Puzzle reward','Prémios recebidos!':'Rewards collected!','Que progresso usar?':'Which progress do you want to use?','Usar o da conta':"Use the account's",'Usar o deste telemóvel':"Use this phone's",'Volta amanhã para ganhar mais.':'Come back tomorrow for more.','Sem erros. Excelente!':'No mistakes. Excellent!','Sem ligação.':'No connection.','Sem ligação. Tenta mais tarde.':'No connection. Try again later.','Subiste de nível!':'Level up!','Sugestão ou erro':'Suggestion or error','Toca outra vez para apagar':'Tap again to delete','Total de níveis:':'Total levels:','Treino concluído!':'Training complete!','Previsão:':'Suggestion:','Guardado na conta.':'Saved to your account.','Nome guardado':'Name saved','Perfil guardado':'Profile saved','Obrigado! Mensagem enviada.':'Thank you! Message sent.','Conta criada. O progresso fica guardado nela.':'Account created. Your progress is saved in it.','Progresso da conta carregado.':'Account progress loaded.','Não foi possível criar perguntas.':'Could not create questions.','Não foi possível guardar.':'Could not save.',
'Entrar':'Sign in','Criar conta':'Create account','Email':'Email','Palavra-passe':'Password','Guardar':'Save','Cancelar':'Cancel','Enviar':'Send','Fechar':'Close','Editar':'Edit','Editar perfil':'Edit profile','Sair da conta':'Sign out','Conta':'Account','Conta (opcional)':'Account (optional)','Estatísticas':'Statistics','Desde':'Since','Jogos':'Games','Respostas certas':'Correct answers','Puzzles':'Puzzles','Imagem':'Picture','Nome':'Name','País':'Country','Total':'Total','Semana':'Week','Por XP':'By XP','Por nível':'By level','Comprar':'Buy','Trocar':'Exchange','Escolhe':'Choose','Certas':'Correct','Erradas':'Wrong','Pergunta':'Question','Prémio':'Reward','Prémios':'Rewards','Completo':'Complete','Completos':'Completed','Puzzles completos':'Completed puzzles','Sem país':'No country','Boa!':'Nice!','Jogador':'Player','Gerais':'General','Temas':'Topics','A carregar…':'Loading…','Abrir':'Open','Fechar':'Close','Puzzle completo':'Puzzle complete','Não entra no jogo':'Not in the game','Opcional: cria uma conta com email e palavra-passe para continuares o jogo noutro telemóvel.':'Optional: create an account with email and password to continue the game on another phone.'
};
if(typeof XA!=='undefined')Object.assign(X,XA);
const P=[
['Diz o que encontraste (ex.: uma bandeira errada ou uma pergunta confusa).','Tell us what you found (e.g. a wrong flag or a confusing question).'],
['Email válido e palavra-passe com pelo menos 6 caracteres.','A valid email and a password with at least 6 characters.'],
['Enviámos um email de confirmação. Confirma e depois carrega em Entrar.','We sent you a confirmation email. Confirm it and then tap Sign in.'],
['Esse email já tem conta. Carrega em Entrar.','That email already has an account. Tap Sign in.'],
['Esse nome já existe. Escolhe outro.','That name is taken. Choose another.'],
['Escolhe um conjunto novo ou sobe a dificuldade de um que já tens','Choose a new set or raise the difficulty of one you already have'],
['As peças ganham-se no bónus e nos baús. Quando completares o puzzle descobres que sítio é e ganhas prémios a dobrar.','You win pieces in the bonus and in chests. When you complete the puzzle you find out which place it is and get double rewards.'],
['A app foi renovada. O teu progresso foi mantido e recebeste 10 pistas e 2 baús de boas-vindas.','The app has been updated. Your progress was kept and you got 10 hints and 2 chests as a welcome gift.'],
['Bem-vindo! Começas com 5 pistas e 1 baú.','Welcome! You start with 5 hints and 1 chest.'],
['Imagem: a bandeira ou o brasão do teu país','Picture: the flag or coat of arms of your country'],
['No treino as pistas são grátis e os prémios do bónus ficam 10% maiores.','Hints are free in practice and bonus prizes are 10% bigger.'],
['O nome tem de ter entre 2 e 16 letras.','The name must have 2 to 16 letters.'],
['Saíste da conta. O progresso continua neste telemóvel.','You signed out. Your progress stays on this phone.'],
['Se saíres perdes os 100 baús gastos.','If you quit you lose the 100 chests spent.'],
['Sem ligação à internet. Os rankings precisam de rede; o jogo funciona sem ela.','No internet connection. Rankings need a connection; the game works without one.'],
['Tem de ficar pelo menos um conjunto no jogo.','At least one set must stay in the game.'],
['Não tens baús. Ganha-os no bónus e nas missões.',"You have no chests. Win them in the bonus and in quests."],
['Não tens erros guardados. Muito bem!','No saved mistakes. Well done!'],
['Toca num nível aberto para jogar esse conjunto nesse nível (os níveis mais baixos dão menos XP). Toca no nível aceso para tirar o conjunto do jogo. Cada vez que sobes de nível abres um conjunto novo ou sobes a dificuldade de um','Tap an unlocked level to play that set at that level (lower levels give less XP). Tap the lit level to take the set out of the game. Each time you level up you unlock a new set or raise the difficulty of one'],
['O Bónus ×3 multiplica os prémios do próximo bónus no fim de um jogo. Tens','Bonus ×3 multiplies the rewards of the next bonus at the end of a game. You have'],
['Encontra os 50 pares de imagens; quanto mais rápido acabares, mais caixas escolhes no fim (com prémios a dobrar).','Find the 50 pairs of pictures; the faster you finish, the more boxes you pick at the end (with double rewards).'],
['peças. Ganham-se no bónus e ao subir de nível. Toca para ver o puzzle e os que já completaste.','pieces. Win them in the bonus and when you level up. Tap to see the puzzle and the ones you have completed.'],
['Treino concluído! +1 escolha no bónus','Training complete! +1 bonus pick'],
['Missão diária: +1 baú e +2 pistas','Daily quest: +1 chest and +2 hints'],
['% de XP. As gerais contam em todas as perguntas (agora +','% XP. General ones count on every question (now +'],
['%); as dos temas só nas perguntas desses temas.','%); topic ones only on questions from those topics.'],
['Cada nível de conquista dá +','Each achievement level gives +'],
['+1 por resposta certa no treino','+1 per correct answer in training'],['+1 por resposta certa no nível 4','+1 per correct answer at level 4'],['+1 por resposta certa em:','+1 per correct answer in:'],['+1 por resposta certa','+1 per correct answer'],['+1 por cada resposta','+1 per answer'],['+1 por cada nível do jogador','+1 per player level'],['+1 por missão cumprida','+1 per completed quest'],['+1 por cada baú ganho','+1 per chest won'],['+1 por pista usada','+1 per hint used'],
['capitais, continentes, vizinhos, territórios, regiões e cidades','capitals, continents, neighbours, territories, regions and cities'],['bandeiras e brasões','flags and coats of arms'],['países no mapa e contornos','countries on the map and outlines'],['rios, lagos, mares, estreitos e ilhas','rivers, lakes, seas, straits and islands'],['montanhas, cordilheiras e vulcões','mountains, ranges and volcanoes'],['população, área, moedas e línguas','population, area, currencies and languages'],['monumentos e Património UNESCO','landmarks and UNESCO World Heritage'],['parques nacionais, desertos, cataratas e glaciares','national parks, deserts, waterfalls and glaciers'],
['Precisas de 100 baús para jogar. Tens','You need 100 chests to play. You have'],['Na conta tens o nível','In your account you are level'],['Neste telemóvel tens o nível','On this phone you are level'],['Não foi possível guardar (','Could not save ('],['Erro ao começar:','Error starting:'],['caixas com prémios a dobrar.','boxes with double rewards.'],['níveis de conquistas','achievement levels'],['respostas em:','answers in:'],['Acabaste em','You finished in'],['Subiste ao nível','You reached level'],['passou ao nível','reached level'],['subiu ao nível','reached level'],['Puzzle completo:','Puzzle complete:'],['· Prémio:','· Reward:'],['— prémios ×','— rewards ×'],['no jogo','in the game'],
['3 peças de puzzle','3 puzzle pieces'],['1 baú e 2 pistas','1 chest and 2 hints'],['e 1 baú','and 1 chest'],
['Total de níveis:','Total levels:'],['Por abrir','Locked'],['Quantas perguntas?','How many questions?'],['para treinar','to practise'],['restantes','left'],['restante','left'],['Tempo esgotado',"Time's up"],['Errado','Wrong'],['Certo!','Correct!'],['Muito bem','Well done'],['Abrir caixas','Open boxes'],['Escolhe outro.','Choose another.'],['Escolhe','Pick'],['caixas','boxes'],['caixa','box'],['erros','mistakes'],['erro','mistake'],['perguntas','questions'],['conjuntos abertos','sets unlocked'],['fora do jogo','not in the game'],['abertos','unlocked'],['no jogo','in the game'],['respostas certas','correct answers'],['Puzzles completos','Completed puzzles'],['Joga desde','Playing since'],['Joga no nível','Plays at level'],['Completado a','Completed on'],['seguido:','in a row:'],['Dia','Day'],['Experiência','Experience'],['Tesouro','Treasure'],['Treinador','Trainer'],['Bónus ×3','Bonus ×3'],['Bónus','Bonus'],['conjuntos','sets'],['conjunto','set'],['jogos','games'],['Pergunta','Question'],['aberto!','unlocked!'],['Feito:','Done:'],['Baú:','Chest:'],
['segundos','seconds'],['pistas','hints'],['pista','hint'],['baús','chests'],['baú','chest'],['peças','pieces'],['peça','piece'],['treinos','trainings'],['treino','training'],['níveis','levels'],['nível','level'],['Nível','Level'],['certas','correct'],['certa','correct'],
];
const R=[
[/^Ganha (.+) XP\.$/,'Earn $1 XP.'],[/^Ganha (\d+) baús\.$/,'Earn $1 chests.'],[/^Completa (\d+) (treinos|treino)\.$/,(m,a,b)=>`Complete ${a} ${b==='treino'?'training':'trainings'}.`],
[/^Acerta (\d+) respostas em: (.*)$/,'Get $1 correct answers in: $2'],[/^(\d+) de (\d+) peças$/,'$1 of $2 pieces'],[/^(\d+) de (\d+)$/,'$1 of $2'],
[/^há (\d+) dias?$/,'$1 days ago'],[/^Desde (.+)$/,'Since $1']
];
if(typeof PA!=='undefined')P.push(...PA);if(typeof RA!=='undefined')R.unshift(...RA);
const PL=P.slice().sort((a,b)=>b[0].length-a[0].length);
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const PRE=PL.map(([a,b])=>[new RegExp((/^[\wÀ-ú]/.test(a)?'(^|[^\\wÀ-ú])':'()')+reEsc(a)+(/[\wÀ-ú]$/.test(a)?'(?![\\wÀ-ú])':''),'g'),b]);
const cache=new Map();
function tr(s){
  const t=s.trim();if(!t||!/[A-Za-zÀ-ú]/.test(t))return s;
  if(cache.has(s))return cache.get(s);
  let out;
  if(X[t])out=s.replace(t,X[t]);
  else{for(const[re,rep]of R)if(re.test(t)){out=s.replace(t,t.replace(re,rep));break}
    if(out==null){let u=s.replace(/(\d+) de (\d+)/g,'$1 of $2');for(const[re,rep]of PRE)u=u.replace(re,(m,p)=>(p||'')+rep);out=u}}
  if(out==null)out=s;cache.set(s,out);return out;
}
window.__tr=tr;
const SKIP=new Set(['SCRIPT','STYLE','svg','INPUT','TEXTAREA']);
const DATA=el=>el&&el.closest&&!el.closest('dt')&&el.closest('[data-nt],.opts,.qtext,#eList,#sBody,#sTitle,.facts,.pics,.rr b');
function walk(n){
  if(n.nodeType===3){if(!DATA(n.parentElement)){const v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v}return}
  if(n.nodeType!==1||SKIP.has(n.nodeName)&&n.nodeName!=='INPUT'&&n.nodeName!=='TEXTAREA')return;
  for(const a of['placeholder','aria-label','title'])if(n.hasAttribute&&n.hasAttribute(a)){const v=tr(n.getAttribute(a));if(v!==n.getAttribute(a))n.setAttribute(a,v)}
  if(SKIP.has(n.nodeName))return;
  for(const c of n.childNodes)walk(c);
}
const go=()=>{walk(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')walk(m.target);else m.addedNodes.forEach(walk)}}).observe(document.body,{childList:true,subtree:true,characterData:true})};
if(document.body)go();else document.addEventListener('DOMContentLoaded',go);
})();
