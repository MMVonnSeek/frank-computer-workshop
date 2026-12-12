const translations = new Map(`
Computer Workshop|Oficina do Computador
Skip to lesson|Pular para a lição
Language|Idioma
Grown-up guide|Guia para adultos
Teacher & parent notes|Para famílias e educadores
Close guide|Fechar guia
The signal station|A estação de sinais
Bring the station back to life.|Coloque a estação de volta em funcionamento.
Help Lumi, Tico, and Nori fix a dark station. Start with a battery and finish with a program that draws the way home.|Ajude Lumi, Tico e Nori a consertar uma estação apagada. Comece com uma bateria e termine com um programa que desenha o caminho de volta.
Start experimenting|Começar a explorar
Course lessons|Lições do curso
Your lesson trail|Sua trilha de lições
{done} of {total} lessons complete|{done} de {total} lições concluídas
complete|concluída
Lesson {now} / {total}|Lição {now} / {total}
Before you start|Antes de começar
What to explain|O que explicar
Check for understanding|Como saber se a criança entendeu
How to teach the course|Como conduzir o curso
Try 20–30 minutes for ages 8–11. For younger learners, try shorter visits and help with typing. Let children point, draw, act out the steps, or explain aloud.|Experimente sessões de 20 a 30 minutos para crianças de 8 a 11 anos. Com as menores, faça sessões mais curtas e ajude na digitação. Deixe que apontem, desenhem, encenem os passos ou expliquem em voz alta.
Start with the story problem. Ask the child to predict what happens, try a case, and explain the result in their own words. Open the circuit view together once they can describe the rule.|Comece pelo problema da história. Peça à criança que faça uma previsão, teste um caso e explique o resultado com as próprias palavras. Abram juntos a visão do circuito quando ela já conseguir descrever a regra.
Research on predicting and tracing code|Pesquisa sobre previsão e acompanhamento de código
Adjacent lessons|Lições vizinhas
Previous|Anterior
Next lesson|Próxima lição
Lesson complete|Lição concluída
Mark complete|Marcar como concluída
Lesson challenge|Desafio da lição
Try this|Experimente
Show a hint|Ver uma dica
Turn on JavaScript to run the interactive labs.|Ative o JavaScript para usar os laboratórios interativos.
Lumi the firefly|Lumi, a vaga-lume
Tico the turtle|Tico, o jabuti
Nori the otter|Nori, a lontra
Circuit playground|Laboratório de circuitos
Relay bell|Campainha com relé
Dock gate|Portão do cais
Dock bell|Campainha do cais
Night light|Luz noturna
Path light|Luz do caminho
Binary light board|Painel de luzes binárias
Signal codebook|Livro de códigos
Parcel counter|Contador de encomendas
Flag controller|Controle da bandeira
Memory lockers|Armários da memória
Power-cycle test bench|Bancada de energia e memória
Counter clock|Relógio do contador
Delivery route|Caminho da entrega
Instruction decoder|Decodificador de instruções
Single-step computer|Computador passo a passo
Countdown loop|Contagem regressiva
Pixel output machine|Máquina de pixels
Text programming desk|Mesa de programação
Turtle and CPU inspector|Inspetor do Tico e da CPU
Close switch|Fechar interruptor
Open switch|Abrir interruptor
Disconnect battery|Desconectar bateria
Connect battery|Conectar bateria
The loop is complete. The bulb is lit!|O caminho está fechado. A lâmpada acendeu!
Switch open. The bulb is dark.|Interruptor aberto. A lâmpada está apagada.
Battery disconnected. The bulb is dark.|Bateria desconectada. A lâmpada está apagada.
Circuit status: switch {switchState}, battery {batteryState}, bulb {bulbState}.|Estado do circuito: interruptor {switchState}, bateria {batteryState}, lâmpada {bulbState}.
closed|fechado
open|aberto
connected|conectada
disconnected|desconectada
lit|acesa
dark|apagada
SWITCH|INTERRUPTOR
BULB|LÂMPADA
BATTERY|BATERIA
AND|E
OR|OU
NOT|NÃO
OUTPUT|SAÍDA
Gate {gate}. A is {a}. Output is {result}.|Porta {gate}. A vale {a}. A saída vale {result}.
Powered latch feedback. Q is {bit}, and the opposite signal is {opposite}.|Realimentação do latch energizado. Q vale {bit}, e o sinal oposto vale {opposite}.
NOT Q|NÃO Q
Turtle at column {x}, row {y}, facing {heading}. Marked cells: {cells}.|Tico na coluna {x}, linha {y}, de frente para {heading}. Casas marcadas: {cells}.
East|Leste
South|Sul
West|Oeste
North|Norte
Half-adder. A is {a}, B is {b}, carry is {carry}, and sum is {sum}.|Meio somador. A vale {a}, B vale {b}, o vai-um vale {carry} e a soma vale {sum}.
CARRY|VAI-UM
SUM|SOMA
Teaching CPU signal map. {message}|Mapa didático de sinais da CPU. {message}
PROGRAM|PROGRAMA
CONTROL|CONTROLE
REGISTER|REGISTRADOR
ADDER / ALU|SOMADOR / ULA
DISPLAY|TELA
{weight} light|Luz que vale {weight}
Number|Número
Station message|Mensagem da estação
One pattern, two ways to read it|Um padrão, dois jeitos de ler
Number from the lit places|Número formado pelas luzes acesas
{weight}s place|Vale {weight}
{bits} in binary = {number} in decimal|{bits} em binário = {number} em decimal
Pattern {bits}. The lit places add up to {number}.|Padrão {bits}. Os valores acesos somam {number}.
Meet at the dock|Venha ao cais
Wait at the station|Espere na estação
Bring a lantern|Traga uma lanterna
Dock is clear|O cais está livre
No message in this codebook|Este código não tem mensagem
Signal {bits}: {message}.|Sinal {bits}: {message}.
Lumi: {count} parcel|Lumi: {count} encomenda
Tico: {count} parcel|Tico: {count} encomenda
Crates of two|Caixas com dois
Loose parcels|Encomendas soltas
Peek at the adder|Veja o somador por dentro
Carry is {carry}. Sum is {sum}. Read together: {bits}.|Vai-um: {carry}. Soma: {sum}. Juntos: {bits}.
Raise flag|Erguer bandeira
Release button|Soltar botão
Lower flag|Baixar bandeira
Flag up|Bandeira no alto
Flag down|Bandeira abaixada
Peek at the feedback circuit|Veja o circuito com realimentação
Button released. The flag still holds its state.|Botão solto. A bandeira mantém a posição.
The flag is {state}. Let go or choose the other signal.|A bandeira está {state}. Solte o botão ou escolha o outro sinal.
raised|erguida
lowered|abaixada
Address {address}|Endereço {address}
Input: {bit}|Entrada: {bit}
Write bit|Gravar bit
RAM cells|Posições da RAM
Reading address {address}. Stored bit: {bit}.|Lendo o endereço {address}. Bit guardado: {bit}.
Input changed to {input}. Address {address} still stores {bit}.|A entrada mudou para {input}. O endereço {address} ainda guarda {bit}.
Wrote {bit} to address {address}.|Gravou {bit} no endereço {address}.
Edit drawing|Editar desenho
Save copy|Salvar cópia
Load saved copy|Carregar cópia salva
Switch off|Desligar
Switch on|Ligar
Power is on|Energia ligada
Power is off|Energia desligada
Working RAM|RAM de trabalho
Startup ROM|ROM de partida
Saved flash|Cópia em flash
Empty|Vazia
START|INICIAR
You drew {drawing} in working RAM.|Você desenhou {drawing} na RAM de trabalho.
Saved {drawing} to flash.|Salvou {drawing} na memória flash.
Loaded {drawing} from flash into working RAM.|Carregou {drawing} da flash para a RAM de trabalho.
The machine read START from ROM. Working RAM is empty.|A máquina leu INICIAR da ROM. A RAM de trabalho está vazia.
Power is off. The working drawing is gone.|A energia está desligada. O desenho da bancada sumiu.
Edit a drawing, then decide whether to save it.|Edite um desenho e decida se quer salvá-lo.
8 output pixels|8 pixels de saída
Output bit pattern {bits}|Padrão de bits da saída: {bits}
Program memory|Memória de programa
Next address|Próximo endereço
Accumulator|Acumulador
Inside the CPU|Dentro da CPU
Output|Saída
RAM[2] · Heading|RAM[2] · Direção
Accumulator bits: {bits}|Bits do acumulador: {bits}
Step instruction|Passo de instrução
Step phase|Passo de fase
Reset|Reiniciar
Use 2 + 4|Usar 2 + 4
Use 2 + 3|Usar 2 + 3
Next phase: {phase}|Próxima fase: {phase}
Fetch|Busca
Decode|Decodificação
Execute|Execução
Stopped|Parou
Your program|Seu programa
Load program|Carregar programa
Loaded source|Código carregado
Step command|Passo de comando
Run|Rodar
Pause|Pausar
Forward|Avançar
Right turn|Virar à direita
Left turn|Virar à esquerda
FORWARD 1–30 · RIGHT or LEFT 90|AVANCE 1–30 · DIREITA ou ESQUERDA 90
FORWARD 1–30 · RIGHT or LEFT 90 · REPEAT 4 [ … ]|AVANCE 1–30 · DIREITA ou ESQUERDA 90 · REPITA 4 [ … ]
Column|Coluna
Row|Linha
Facing|Direção
Program edited. Press Load program to use your changes.|Programa editado. Use Carregar programa para aplicar as mudanças.
Program loaded. Choose Step command or Run.|Programa carregado. Escolha Passo de comando ou Rodar.
The previous program is still loaded.|O programa anterior continua carregado.
Paused.|Em pausa.
Ready to fetch the first instruction.|Pronto para buscar a primeira instrução.
Fetched {instruction} from program memory.|Buscou {instruction} na memória de programa.
Decoded {instruction}. Ready to execute.|Decodificou {instruction}. Pronto para executar.
Loaded {value} into the accumulator.|Carregou {value} no acumulador.
Accumulator now holds {value}.|O acumulador agora guarda {value}.
Copied RAM[{address}] into the accumulator.|Copiou RAM[{address}] para o acumulador.
Copied {value} into RAM[{address}].|Copiou {value} para RAM[{address}].
Added {delta} to the coordinate, wrapping at the grid edge.|Somou {delta} à coordenada. Na borda, a grade continua do outro lado.
Wrapped the heading to {heading}.|Ajustou a direção para {heading}.
Copied {value} into the output register.|Copiou {value} para o registrador de saída.
Wrote a 1 at display pixel ({x}, {y}).|Gravou 1 no pixel ({x}, {y}) da tela.
Program finished.|O programa terminou.
Jumped to address {address}.|Saltou para o endereço {address}.
The accumulator is not zero. Continue to the next address.|O acumulador não vale zero. Siga para o próximo endereço.
LOAD|CARREGAR
ADD|SOMAR
STORE|GRAVAR
READ|LER
OUT|SAÍDA
STOP|PARE
PLOT|MARCAR
JUMP|SALTE
IF ZERO, JUMP|SE ZERO, SALTE
WRAP|AJUSTAR
Keep the program under 4,000 characters.|Use menos de 4.000 caracteres no programa.
Type a command, such as {example}.|Digite um comando, como {example}.
Line {line} needs a whole number from 0 to {max}.|A linha {line} precisa de um número inteiro de 0 a {max}.
Line {line} needs a turn in multiples of 90 degrees.|A linha {line} precisa de uma curva em múltiplos de 90 graus.
Use at most six nested repeat commands.|Use no máximo seis comandos de repetição um dentro do outro.
Add [ after the repeat count on line {line}.|Coloque [ depois da quantidade de repetições na linha {line}.
Unknown command on line {line}. Try {commands}.|Comando desconhecido na linha {line}. Tente {commands}.
Add ] to finish the repeat command.|Coloque ] para terminar o comando de repetição.
This program is too long after repeating. Try fewer steps or repeats.|O programa ficou comprido demais após repetir. Tente menos passos ou repetições.
Dock button|Botão no cais
Toggle bell battery|Alternar bateria da campainha
Press dock button|Apertar botão no cais
Release dock button|Soltar botão no cais
Switch moved. The bell rings!|A chave se moveu. A campainha toca!
Switch moved. The bell has no battery.|A chave se moveu. A campainha está sem bateria.
The control signal is off. The bell switch is open.|O sinal de controle está desligado. A chave da campainha está aberta.
Control circuit|Circuito de controle
Bell circuit|Circuito da campainha
Magnet|Eletroímã
Lumi’s key|Chave da Lumi
Tico’s key|Chave do Tico
Left button|Botão da esquerda
Right button|Botão da direita
Bright sensor|Sensor de claridade
Visitor button|Botão da visita
Turn Lumi’s key|Virar chave da Lumi
Turn Tico’s key|Virar chave do Tico
Cover sensor|Cobrir sensor
Uncover sensor|Descobrir sensor
Test this case|Testar este caso
Make a prediction, then test your case.|Faça uma previsão e teste este caso.
The dock gate opens.|O portão do cais abriu.
The dock gate stays shut.|O portão do cais ficou fechado.
The bell rings!|A campainha tocou!
The bell stays quiet.|A campainha ficou em silêncio.
The light shines.|A luz acendeu.
The light stays dark.|A luz ficou apagada.
Awaiting test|À espera do teste
Cases you tested|Casos que você testou
{tested} of {total} cases tested|{tested} de {total} casos testados
On|Ligado
Off|Desligado
Yes|Sim
No|Não
Look inside the circuit|Veja o circuito por dentro
Both keys complete the same path. Engineers call this AND.|As duas chaves fecham o mesmo caminho. Essa é a regra da porta E.
Either switch completes its own path. Engineers call this OR.|Cada interruptor pode fechar seu caminho. Essa é a regra da porta OU.
The lamp does the opposite of the bright signal. Engineers call this NOT.|A lâmpada faz o contrário do sinal de claridade. Essa é a regra da porta NÃO.
First NOT turns bright into dark. Then AND checks for darkness and the visitor.|Primeiro a porta NÃO inverte o sinal de claridade. Depois a porta E verifica se está escuro e se há uma visita.
Dark signal|Sinal de escuro
Gate open|Portão aberto
Gate shut|Portão fechado
Ring|Toca
Quiet|Em silêncio
Tap the bell|Dar um pulso
Hold counter|Segurar contador
Clock ticks|Pulsos do relógio
Counter|Contador
The tick arrived, but Hold kept the number at {number}.|O pulso chegou, mas Segurar manteve o número em {number}.
One tick moved the counter to {number}.|Um pulso mudou o contador para {number}.
Tap the bell to send one clock tick.|Dê um pulso para enviar uma batida do relógio.
Plan a few moves first, then walk the route.|Planeje alguns movimentos e depois percorra o caminho.
Forward one|Avançar uma casa
Walk next step|Executar próximo passo
Start route again|Recomeçar caminho
Clear route|Limpar caminho
Remove last move|Remover último movimento
Counter bits|Bits do contador
Your route|Seu caminho
Parcel marker at column {x}, row {y}.|Marca da entrega na coluna {x}, linha {y}.
The delivery arrived at the marked square!|A entrega chegou à casa marcada!
Route finished. Tico missed the marker. Try a different plan.|Caminho concluído. Tico não chegou à marca. Tente outro plano.
Tico is at column {x}, row {y}.|Tico está na coluna {x}, linha {y}.
Route added. Can you predict where Tico will end up?|Instrução adicionada. Você consegue prever onde Tico vai parar?
Bit {number}|Bit {number}
Send to the machine|Enviar para a máquina
Operation|Operação
Operand|Operando
Ignored|Ignorado
Instruction word|Palavra de instrução
Turn the bits to choose an instruction and its number.|Mude os bits para escolher a instrução e o número.
Reset the machine before sending another word.|Reinicie a máquina antes de enviar outra palavra.
Starting count: {value}|Contagem inicial: {value}
Station gate test: {state}.|Teste do portão da estação: {state}.
Dock bell test: {state}.|Teste da campainha do cais: {state}.
Lamp test: {state}.|Teste da lâmpada: {state}.
Two switches in one path.|Dois interruptores no mesmo caminho.
Two paths, one switch on each path.|Dois caminhos, com um interruptor em cada.
`.trim().split('\n').map(line => line.split('|')));

const commands = {
  en: { forward: 'FORWARD', right: 'RIGHT', left: 'LEFT', repeat: 'REPEAT' },
  'pt-BR': { forward: 'AVANCE', right: 'DIREITA', left: 'ESQUERDA', repeat: 'REPITA' }
};

let currentLanguage = 'en';

export const getLanguage = () => currentLanguage;
export const words = () => commands[currentLanguage];

export function setLanguage(language) {
  currentLanguage = language === 'pt-BR' ? 'pt-BR' : 'en';
}

export function t(message, values = {}) {
  const text = currentLanguage === 'pt-BR' ? translations.get(message) ?? message : message;
  return text.replace(/\{(\w+)\}/g, (token, key) => values[key] ?? token);
}
