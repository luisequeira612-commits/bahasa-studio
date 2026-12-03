(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const tr=(vocabId,prompt,answer)=>({vocabId,type:'translate_es_target',prompt,answer,answerLanguage:'it',explanation:'Traduce al italiano.'});
const mc=(vocabId,prompt,options,answer)=>({vocabId,type:'mc',prompt,options,answer,explanation:'Práctica estructural; pendiente de cotejo lingüístico.'});
const fill=(vocabId,prompt,answer)=>({vocabId,type:'fill',prompt,answer,acceptedAnswers:[answer],answerLanguage:'it',explanation:'Completa la frase.'});
const order=(vocabId,prompt,words,correctOrder)=>({vocabId,type:'order',prompt,words,correctOrder,explanation:'Ordena la frase.'});
const mask=(sentence,target)=>{const forms=[target,target.replace(/^(?:l['’]|il |lo |la |i |gli |le |un |uno |una )/i,'')];for(const form of forms){if(!form)continue;const i=sentence.toLocaleLowerCase('it').indexOf(form.toLocaleLowerCase('it'));if(i>=0)return sentence.slice(0,i)+'___'+sentence.slice(i+form.length);}return '___';};
const reviewAnswers={
'it_a2_u4_v09':'il totale','it_a2_u4_v12':'il bancomat',
'it_a2_u7_v03':'il tabellone','it_a2_u7_v04':'il ritardo',
'it_a2_u3_v07':'la piazza','it_a2_u3_v01':'il quartiere',
'it_a2_u8_v10':'la cancellazione','it_a2_u9_v04':'il rimborso'
};
function makeUnit(number,title,desc,grammar,trap,words,lessonSpecs){
 const vocab=words.map((w,i)=>v('it_a2_u'+number+'_v'+String(i+1).padStart(2,'0'),...w));
 const ids=vocab.map(x=>x.id);
 const lessons=lessonSpecs.map(s=>{
  const own=s[3].map(index=>ids[index]),reviews=s[4]||[];
  const exercises=[
   ...own.map(id=>tr(id,'Traduce «'+vocab[ids.indexOf(id)].esp+'».',vocab[ids.indexOf(id)].target)),
   ...reviews.map(id=>tr(id,'Recupera el vocabulario anterior: «'+reviewAnswers[id]+'».',reviewAnswers[id])),
   fill(own[0],'Completa: '+mask(vocab[ids.indexOf(own[0])].ex,vocab[ids.indexOf(own[0])].target),vocab[ids.indexOf(own[0])].target)
  ];
  return {title:s[0],objective:s[1],grammar:s[2],vocabIds:own,reviewVocabIds:reviews,exercises};
 });
 const first=vocab[0],second=vocab[1],third=vocab[2];
 return {unitNumber:number,id:'it_a2_u'+number,title,desc,grammar,trap,vocab,lessons,exercises:[
  ...vocab.map(x=>tr(x.id,'Traduce «'+x.esp+'».',x.target)),
  order(first.id,'Ordena: «'+first.exEsp+'».',first.ex.split(' '),first.ex.split(' ')),
  fill(second.id,'Completa: '+mask(second.ex,second.target),second.target),
  mc(third.id,'¿Qué significa «'+third.target+'»?',[third.esp,'una palabra distinta','ninguna de las anteriores'],0)
 ]};
}
const u10=makeUnit(10,'Unidad 10: Comer fuera y elegir un menú','Comprende las partes de un menú, pregunta por ingredientes y formas de cocción y pide una cuenta adecuada a la situación.','Se amplía el vocabulario de restauración más allá de pedir comida. Se comparan opciones con più/meno di y si usa vorrei sapere se… para preguntar con cortesía. Se practican expresiones de ingredientes y restricciones alimentarias sin presentar consejos médicos.',{title:'Primo y secondo son platos, no números de orden','detail':'En un menú italiano, primo suele ser un primer plato (por ejemplo, pasta o risotto) y secondo un plato principal de proteína. La composición concreta depende del restaurante.'},[
['l’antipasto','el entrante','Come antipasto prendiamo delle verdure.','Como entrante pedimos unas verduras.'],
['il primo','el primer plato','Come primo scelgo il risotto.','Como primer plato elijo el risotto.'],
['il secondo','el segundo plato','Il secondo è a base di pesce.','El segundo plato es a base de pescado.'],
['il contorno','la guarnición','Vorrei un contorno di verdure.','Quisiera una guarnición de verduras.'],
['il dolce','el postre','Dividiamo un dolce in due.','Compartimos un postre entre dos.'],
['l’ingrediente','el ingrediente','Qual è l’ingrediente principale?','¿Cuál es el ingrediente principal?'],
['l’allergia','la alergia','Devo segnalare un’allergia.','Tengo que indicar una alergia.'],
['senza glutine','sin gluten','Avete un piatto senza glutine?','¿Tienen un plato sin gluten?'],
['la cottura','la cocción / punto de cocción','Preferisco una cottura leggera.','Prefiero una cocción ligera.'],
['al dente','al dente','La pasta è cotta al dente.','La pasta está cocida al dente.'],
['ben cotto','bien hecho / bien cocido','Vorrei il pesce ben cotto.','Quisiera el pescado bien cocido.'],
['il conto separato','la cuenta por separado','Possiamo chiedere il conto separato?','¿Podemos pedir la cuenta por separado?']
],[
['Lección 1: Las partes del menú','Distingue entre entrante, primer plato y segundo plato.','Antipasto, primo y secondo nombran partes habituales de un menú; el uso concreto puede variar según el local.',[0,1,2],['it_a2_u4_v09']],
['Lección 2: Guarniciones y postres','Pide una guarnición o comparte un postre.','Contorno suele acompañar al plato principal; dolce puede ser un postre o algo dulce.',[3,4],['it_a2_u4_v12']],
['Lección 3: Ingredientes y alergias','Pregunta por ingredientes y comunica una alergia.','Ingrediente es masculino; allergia es femenino. Para comunicar una alergia se puede decir Ho un’allergia a… o Devo segnalare un’allergia.',[5,6],['it_a2_u6_v11']],
['Lección 4: Restricciones y cocción','Pregunta por una opción sin gluten y expresa el punto de cocción.','Senza glutine significa sin gluten; cottura nombra el proceso o punto de cocción. La expresión al dente se usa especialmente para la pasta.',[7,8,9],[]],
['Lección 5: Preferencias y cuenta','Pide un plato bien cocido y una cuenta por separado.','Ben cotto concuerda con el sustantivo; conto separato es una petición para dividir o emitir cuentas por separado.',[10,11],['it_a2_u4_v09']]
]);
const u11=makeUnit(11,'Unidad 11: Actividades culturales recientes','Habla de conciertos, espectáculos y exposiciones a los que has asistido y comprende información sobre entradas y disponibilidad.','Se introduce el passato prossimo con avere para acciones recientes: ho partecipato, ho assistito, ho visto. Se contrastan participios regulares con formas frecuentes como visto; assistere a conserva la preposición a.',{title:'Assistere a significa presenciar','detail':'En el sentido de acudir como espectador, assistere requiere la preposición a: Ho assistito a un concerto. No se usa como sinónimo directo de aiutare.'},[
['il concerto','el concierto','Ieri ho assistito a un concerto.','Ayer asistí a un concierto.'],
['lo spettacolo','el espectáculo / función','Lo spettacolo è iniziato alle nove.','El espectáculo empezó a las nueve.'],
['la mostra','la exposición','Abbiamo visitato una mostra fotografica.','Visitamos una exposición fotográfica.'],
['la biglietteria','la taquilla','La biglietteria apre alle dieci.','La taquilla abre a las diez.'],
['l’ingresso','la entrada / acceso','L’ingresso è compreso nel biglietto.','La entrada está incluida en el billete.'],
['la fila','la fila / cola','Abbiamo fatto la fila per entrare.','Hicimos cola para entrar.'],
['il posto a sedere','el asiento / plaza sentada','Non c’è più un posto a sedere.','Ya no hay ningún asiento disponible.'],
['esaurito','agotado','I biglietti sono esauriti.','Las entradas están agotadas.'],
['in programma','programado / en cartelera','Che cosa c’è in programma stasera?','¿Qué hay programado esta noche?'],
['partecipare','participar','Ho partecipato a un festival.','Participé en un festival.'],
['assistere a','asistir a / presenciar','Abbiamo assistito a una commedia.','Asistimos a una comedia.'],
['emozionante','emocionante','È stato uno spettacolo emozionante.','Fue un espectáculo emocionante.']
],[
['Lección 1: Conciertos y espectáculos','Cuenta a qué concierto o espectáculo asististe.','Passato prossimo de assistere: ho assistito. El participio assistito se combina con avere en este uso.',[0,1],['it_a2_u7_v03']],
['Lección 2: Exposiciones y taquilla','Habla de una exposición y pregunta por la taquilla.','Mostra es femenino; biglietteria nombra el lugar donde se venden entradas.',[2,3],['it_a2_u7_v04']],
['Lección 3: Entradas y colas','Comprende el acceso y pregunta cuánto hay que esperar.','Ingresso puede referirse al acceso o al precio de entrada; fila puede significar fila o cola según el contexto.',[4,5],['it_a2_u4_v09']],
['Lección 4: Asientos y disponibilidad','Comprende si quedan asientos o si las entradas están agotadas.','Posto a sedere es una plaza sentada; esaurito concuerda con el sustantivo: biglietti esauriti.',[6,7],['it_a2_u8_v10']],
['Lección 5: Participar y valorar una actividad','Cuenta en qué actividad participaste y cómo fue.','Passato prossimo: ho partecipato. Assistere a rige la preposición a; emozionante es invariable en género.',[8,9,10,11],['it_a2_u7_v03']]
]);
const u12=makeUnit(12,'Unidad 12: Excursiones y visitas culturales','Organiza una excursión, comprende una visita guiada y describe lugares, horarios y experiencias de una salida.','Se consolidan passato prossimo y expresiones de duración y valoración: abbiamo scoperto, ho fotografato, è durato. Se practican adjetivos en grado comparativo y expresiones para describir un lugar visitado.',{title:'Guida turistica y visita guidata','detail':'Guida turistica puede referirse a la persona que acompaña o a una guía de viaje según el contexto; visita guidata es una visita conducida por una persona guía.'},[
['l’escursione','la excursión','Domenica abbiamo fatto un’escursione.','El domingo hicimos una excursión.'],
['la visita guidata','la visita guiada','La visita guidata dura un’ora.','La visita guiada dura una hora.'],
['la guida turistica','el guía turístico / la guía turística','La guida turistica ci ha accompagnati.','El guía turístico nos acompañó.'],
['il monumento','el monumento','Abbiamo fotografato un monumento antico.','Fotografiamos un monumento antiguo.'],
['il centro storico','el casco histórico','Il centro storico è molto affollato.','El casco histórico está muy concurrido.'],
['il panorama','el paisaje / panorama','Dal castello si vede un bel panorama.','Desde el castillo se ve un bonito panorama.'],
['il punto di ritrovo','el punto de encuentro','Il punto di ritrovo è davanti al museo.','El punto de encuentro está delante del museo.'],
['la durata','la duración','La durata dell’escursione è di tre ore.','La duración de la excursión es de tres horas.'],
['la passeggiata','el paseo','Dopo pranzo abbiamo fatto una passeggiata.','Después de comer dimos un paseo.'],
['fotografare','fotografiar','Mi piace fotografare i monumenti.','Me gusta fotografiar los monumentos.'],
['affollato','concurrido / lleno de gente','Il museo era molto affollato.','El museo estaba muy concurrido.'],
['il souvenir','el recuerdo / recuerdo turístico','Ho comprato un piccolo souvenir.','Compré un pequeño recuerdo.']
],[
['Lección 1: Excursiones y visitas guiadas','Describe una excursión y pregunta por una visita guiada.','Escursione es femenino; visita guidata concuerda en género y número con visita.',[0,1],['it_a2_u3_v07']],
['Lección 2: Guías y monumentos','Habla de la persona guía y de los monumentos visitados.','Guida turistica puede designar a la persona guía; monumento es masculino.',[2,3],['it_a2_u7_v03']],
['Lección 3: Lugares y paisajes','Describe el casco histórico y el paisaje de una visita.','Centro storico es masculino; panorama es masculino. Se usan adjetivos para describir lugares.',[4,5],['it_a2_u3_v01']],
['Lección 4: Encuentros y duración','Comprende el punto de encuentro y la duración de una actividad.','Punto di ritrovo indica dónde reunirse; durata es femenino y suele combinarse con essere o durare.',[6,7],['it_a2_u7_v04']],
['Lección 5: Paseos y recuerdos','Cuenta qué hiciste, qué fotografiaste y qué recuerdo compraste.','Passato prossimo de fare: abbiamo fatto; fotografare forma fotografato. Affollato concuerda con el sustantivo.',[8,9,10,11],['it_a2_u8_v10']]
]);

function ensureItalianA2LessonPractice(units, previousUnits) {
  const vocabById = new Map([...previousUnits, ...units].flatMap(unit => unit.vocab.map(word => [word.id, word])));
  for (const unit of units) {
    const introduced = new Set();
    for (const [lessonIndex, lesson] of unit.lessons.entries()) {
      const exercises = lesson.exercises || (lesson.exercises = []);
      if (exercises.length > 12) throw new Error(unit.id + ' / ' + lesson.title + ': more than 12 authored lesson exercises.');
      const existingPrompts = new Set(exercises.map(item => String(item.prompt || '').trim().toLocaleLowerCase('it')));
      const ids = [...new Set([...introduced, ...(lesson.reviewVocabIds || []), ...(lesson.vocabIds || [])])];
      const pool = ids.map(id => vocabById.get(id)).filter(word => word && word.target && word.esp && word.ex);
      const generated = [];
      const add = exercise => {
        const prompt = String(exercise.prompt || '').trim().toLocaleLowerCase('it');
        if (!prompt || existingPrompts.has(prompt)) return;
        existingPrompts.add(prompt);
        generated.push(exercise);
      };
      for (const [wordIndex, word] of pool.entries()) {
        const otherWords = pool.filter(item => item.id !== word.id);
        const meaningOptions = [...new Set([word.esp, ...otherWords.map(item => item.esp)])].slice(0, 3);
        if (meaningOptions.length >= 2) {
          const shift = (unit.unitNumber + lessonIndex + wordIndex) % meaningOptions.length;
          const options = meaningOptions.slice(shift).concat(meaningOptions.slice(0, shift));
          add({ vocabId: word.id, type: 'mc', prompt: '¿Qué significa «' + word.target + '» en italiano?', options, answer: options.indexOf(word.esp), explanation: 'Identifica el significado de una expresión ya presentada.' });
        }
        add({ vocabId: word.id, type: 'translate_es_target', prompt: 'Escribe en italiano: «' + word.esp + '».', answer: word.target, answerLanguage: 'it', explanation: 'Recuperación activa del vocabulario.' });
        const escaped = word.target.replace(/[.*+?^${}()|[\]\\]/g, '\\root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};');
        const forms = [word.target, word.target.replace(/^(?:l['’]|il |lo |la |i |gli |le |un |uno |una )/i, '')].filter(Boolean);
        let masked = word.ex;
        let answer = word.target;
        let found = false;
        for (const form of forms) {
          const index = masked.toLocaleLowerCase('it').indexOf(form.toLocaleLowerCase('it'));
          if (index >= 0) {
            masked = masked.slice(0, index) + '___' + masked.slice(index + form.length);
            found = true;
            break;
          }
        }
        if (found) add({ vocabId: word.id, type: 'fill', prompt: 'Completa la frase: ' + masked, answer, acceptedAnswers: [answer], answerLanguage: 'it', explanation: 'Recupera la expresión dentro de un contexto.' });
        const tokens = String(word.ex).trim().split(/\s+/);
        if (tokens.length >= 2 && tokens.length <= 12) {
          const scrambled = tokens.slice(1).concat(tokens[0]);
          add({ vocabId: word.id, type: 'order', prompt: 'Reconstruye la frase italiana: «' + word.exEsp + '».', words: scrambled, correctOrder: tokens, explanation: 'Ordena los elementos para reconstruir una frase completa.' });
        }
        if (word.exEsp && word.exEsp !== word.esp) {
          add({ vocabId: word.id, type: 'translate_es_target', prompt: 'Traduce al italiano la frase: «' + word.exEsp + '».', answer: word.ex, answerLanguage: 'it', explanation: 'Aplica el vocabulario en una situación contextualizada.' });
          const contextOptions = [...new Set([word.exEsp, ...otherWords.map(item => item.exEsp).filter(Boolean)])].slice(0, 3);
          if (contextOptions.length >= 2) {
            const shift = (unit.unitNumber + lessonIndex + wordIndex + 1) % contextOptions.length;
            const options = contextOptions.slice(shift).concat(contextOptions.slice(0, shift));
            add({ vocabId: word.id, type: 'mc', prompt: '¿Qué comunica esta frase: «' + word.ex + '»?', options, answer: options.indexOf(word.exEsp), explanation: 'Interpreta el sentido de una frase ya trabajada.' });
          }
        }
      }
      if (exercises.length + generated.length < 12) {
        throw new Error(unit.id + ' / ' + lesson.title + ': insufficient distinct contextual practice (' + exercises.length + ' existing, ' + generated.length + ' new).');
      }
      const selected = [];
      for (const type of ['mc', 'order', 'translate_es_target', 'fill']) {
        if (!exercises.some(item => item.type === type)) {
          const index = generated.findIndex(item => item.type === type);
          if (index >= 0) selected.push(generated.splice(index, 1)[0]);
        }
      }
      exercises.push(...selected, ...generated.slice(0, Math.max(0, 12 - exercises.length - selected.length)));
      if (exercises.length !== 12) throw new Error(unit.id + ' / ' + lesson.title + ': expected exactly 12 exercises, received ' + exercises.length + '.');
      for (const id of lesson.vocabIds || []) introduced.add(id);
    }
  }
}

root.GUARDI_CURRICULUM_BLOCKS=root.GUARDI_CURRICULUM_BLOCKS||{};
root.GUARDI_CURRICULUM_BLOCKS.it=root.GUARDI_CURRICULUM_BLOCKS.it||{};
root.GUARDI_CURRICULUM_BLOCKS.it.A2=root.GUARDI_CURRICULUM_BLOCKS.it.A2||{};
const currentUnits = [u10,u11,u12];
const previousUnits = Object.values(root.GUARDI_CURRICULUM_BLOCKS.it.A2).flatMap(block => block.units || []);
ensureItalianA2LessonPractice(currentUnits, previousUnits);
root.GUARDI_CURRICULUM_BLOCKS.it.A2['10-12']={units:currentUnits};
})(typeof window!=='undefined'?window:globalThis);
