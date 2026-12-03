(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const tr=(vocabId,prompt,answer)=>({vocabId,type:'translate_es_target',prompt,answer,answerLanguage:'it',explanation:'Traduce al italiano.'});
const mc=(vocabId,prompt,options,answer)=>({vocabId,type:'mc',prompt,options,answer,explanation:'Práctica estructural; pendiente de cotejo lingüístico.'});
const fill=(vocabId,prompt,answer)=>({vocabId,type:'fill',prompt,answer,acceptedAnswers:[answer],answerLanguage:'it',explanation:'Completa la frase.'});
const order=(vocabId,prompt,words,correctOrder)=>({vocabId,type:'order',prompt,words,correctOrder,explanation:'Ordena la frase.'});
const mask=(sentence,target)=>{const forms=[target,target.replace(/^(?:l['’]|il |lo |la |i |gli |le |un |uno |una )/i,'')];for(const form of forms){if(!form)continue;const i=sentence.toLocaleLowerCase('it').indexOf(form.toLocaleLowerCase('it'));if(i>=0)return sentence.slice(0,i)+'___'+sentence.slice(i+form.length);}return '___';};
const reviewAnswers={
'it_a2_u1_v01':'di solito','it_a2_u1_v04':'ogni giorno',
'it_a2_u5_v10':'preferire','it_a2_u6_v12':'disponibile',
'it_a2_u7_v04':'il ritardo','it_a2_u12_v09':'la passeggiata',
'it_a2_u12_v01':'l’escursione','it_a2_u11_v01':'il concerto',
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
 const first=vocab[0],second=vocab[1],third=vocab[2],orderWords=first.ex.split(' ');
 return {unitNumber:number,id:'it_a2_u'+number,title,desc,grammar,trap,vocab,lessons,exercises:[
  ...vocab.map(x=>tr(x.id,'Traduce «'+x.esp+'».',x.target)),
  order(first.id,'Ordena: «'+first.exEsp+'».',orderWords.slice().reverse(),orderWords),
  fill(second.id,'Completa: '+mask(second.ex,second.target),second.target),
  mc(third.id,'¿Qué significa «'+third.target+'»?',[third.esp,'una palabra distinta','ninguna de las anteriores'],0)
 ]};
}
const u16=makeUnit(16,'Unidad 16: Proyectos y responsabilidades','Habla de proyectos, plazos, entregas y objetivos en el trabajo o los estudios.','Se practican expresiones para organizar tareas y hablar de resultados. Se amplía riuscire a + infinitivo y se consolidan dovere y potere para expresar obligaciones y posibilidades.',{title:'Riuscire a + infinitivo',detail:'Riuscire a significa conseguir o lograr hacer algo: riesco a finire, non riesci a venire. No se confunde con potere, que expresa posibilidad o permiso.'},[
['il progetto','el proyecto','Il progetto è quasi finito.','El proyecto está casi terminado.'],
['la scadenza','la fecha límite','La scadenza è venerdì.','La fecha límite es el viernes.'],
['consegnare','entregar / presentar un trabajo','Devo consegnare il lavoro domani.','Tengo que entregar el trabajo mañana.'],
['la presentazione','la presentación','La presentazione dura dieci minuti.','La presentación dura diez minutos.'],
['la ricerca','la investigación / búsqueda','La ricerca richiede tempo.','La investigación requiere tiempo.'],
['collaborare','colaborar','Dobbiamo collaborare per finire il progetto.','Tenemos que colaborar para terminar el proyecto.'],
['il risultato','el resultado','Il risultato è positivo.','El resultado es positivo.'],
['l’obiettivo','el objetivo','L’obiettivo è chiaro.','El objetivo está claro.'],
['il materiale','el material','Il materiale è pronto.','El material está listo.'],
['gli appunti','los apuntes','Gli appunti sono nel quaderno.','Los apuntes están en el cuaderno.'],
['riuscire a','conseguir / lograr','Riuscire a finire entro oggi è possibile.','Conseguir terminar antes de hoy es posible.'],
['la consegna','la entrega','La consegna del progetto è domani.','La entrega del proyecto es mañana.']
],[
['Lección 1: Proyectos y plazos','Describe un proyecto y cuándo debe terminarse.','Progetto es masculino; scadenza es femenino. Se usa la scadenza di un progetto para hablar de su fecha límite.',[0,1],['it_a2_u1_v01']],
['Lección 2: Entregar y presentar','Explica qué trabajo debes entregar y cuánto dura una presentación.','Consegnare es un verbo en -are; presentazione es femenino. Dovere + infinitivo expresa obligación.',[2,3],['it_a2_u1_v04']],
['Lección 3: Investigar y colaborar','Habla de una investigación y del trabajo en equipo.','Ricerca es femenino; collaborare se combina con per + infinitivo para expresar finalidad.',[4,5],['it_a2_u5_v10']],
['Lección 4: Resultados y objetivos','Describe un resultado y un objetivo.','Risultato es masculino; obiettivo empieza por vocal y lleva el artículo l’.', [6,7],['it_a2_u6_v12']],
['Lección 5: Materiales, apuntes y entregas','Comprueba los materiales y explica si consigues terminar a tiempo.','Materiale y appunti nombran recursos de trabajo; riuscire a + infinitivo expresa lograr hacer algo; consegna es el acto o fecha de entrega.',[8,9,10,11],['it_a2_u7_v04']]
]);
const u17=makeUnit(17,'Unidad 17: Ocio, actividades y grupos','Habla de actividades recreativas, deporte, talleres y participación en asociaciones o grupos.','Se amplían las expresiones de preferencias y frecuencia. Se practica iscriversi a + sustantivo y allenarsi para describir actividades habituales.',{title:'Iscriversi a',detail:'Iscriversi es un verbo pronominal y rige la preposición a: mi iscrivo a un laboratorio, si iscrive a una squadra.'},[
['il passatempo','el pasatiempo','La lettura è il mio passatempo preferito.','La lectura es mi pasatiempo favorito.'],
['la palestra','el gimnasio','Vado in palestra due volte alla settimana.','Voy al gimnasio dos veces por semana.'],
['allenarsi','entrenar','Allenarsi dopo il lavoro mi aiuta a rilassarmi.','Entreno después del trabajo.'],
['il torneo','el torneo','Il torneo comincia sabato.','El torneo empieza el sábado.'],
['la squadra','el equipo','La squadra si allena ogni martedì.','El equipo entrena cada martes.'],
['fare volontariato','hacer voluntariado','Faccio volontariato nel fine settimana.','Hago voluntariado el fin de semana.'],
['il laboratorio','el taller','Il laboratorio di fotografia è gratuito.','El taller de fotografía es gratuito.'],
['iscriversi a','inscribirse en','Voglio iscrivermi a un laboratorio.','Quiero inscribirme en un taller.'],
['il circolo','el club / asociación','Il circolo organizza attività per tutti.','El club organiza actividades para todos.'],
['l’attività all’aperto','la actividad al aire libre','Preferisco un’attività all’aperto.','Prefiero una actividad al aire libre.'],
['la competizione','la competición','La competizione è aperta a tutti.','La competición está abierta a todos.'],
['il campionato','el campeonato','Il campionato finisce a giugno.','El campeonato termina en junio.']
],[
['Lección 1: Pasatiempos y gimnasio','Habla de tus pasatiempos y de ir al gimnasio.','Passatempo es masculino; palestra es femenino. Para expresar frecuencia se usan expresiones como due volte alla settimana.',[0,1],['it_a2_u12_v09']],
['Lección 2: Entrenar y competir','Describe cuándo entrenas y cuándo empieza un torneo.','Allenarsi es pronominal: mi alleno, ti alleni. Torneo es masculino.',[2,3],['it_a2_u1_v04']],
['Lección 3: Equipos y voluntariado','Habla de un equipo y de hacer voluntariado.','Squadra es femenino; fare volontariato se construye con fare + sustantivo.',[4,5],['it_a2_u12_v01']],
['Lección 4: Talleres e inscripciones','Pregunta por un taller e indica que quieres inscribirte.','Laboratorio es masculino; iscriversi a rige la preposición a.',[6,7],['it_a2_u11_v01']],
['Lección 5: Asociaciones y actividades','Describe un club, actividades al aire libre y campeonatos.','Circolo es masculino; attività es femenino; competizione y campionato permiten hablar de eventos y grupos.',[8,9,10,11],['it_a2_u5_v10']]
]);
const u18=makeUnit(18,'Unidad 18: Invitaciones, disculpas y cambios de planes','Acepta o rechaza propuestas con cortesía, explica imprevistos y negocia una nueva fecha u horario.','Se amplían las expresiones para reaccionar y proponer alternativas: purtroppo, magari, in alternativa. Se practican mettersi d’accordo, essere d’accordo y los verbos proporre, organizzare y rimandare.',{title:'Mettersi d’accordo',detail:'Mettersi d’accordo significa llegar a un acuerdo: dobbiamo metterci d’accordo sull’orario. Essere d’accordo significa estar de acuerdo con una propuesta o una opinión.'},[
['purtroppo','por desgracia / lamentablemente','Purtroppo non posso venire stasera.','Por desgracia no puedo venir esta noche.'],
['magari','quizá / tal vez','Magari possiamo cenare insieme sabato.','Quizá podemos cenar juntos el sábado.'],
['proporre','proponer','Vorrei proporre un’altra data.','Quisiera proponer otra fecha.'],
['organizzare','organizar','Organizzare una cena richiede tempo.','Organizar una cena requiere tiempo.'],
['rimandare','aplazar / posponer','Dobbiamo rimandare la riunione.','Tenemos que aplazar la reunión.'],
['l’imprevisto','el imprevisto','Un imprevisto ha cambiato i nostri piani.','Un imprevisto cambió nuestros planes.'],
['l’impegno','el compromiso / la obligación','Ho un impegno domani sera.','Tengo un compromiso mañana por la noche.'],
['avvisare','avisar','Ti avviso appena arrivo.','Te aviso en cuanto llegue.'],
['mettersi d’accordo','ponerse de acuerdo','Mettersi d’accordo sull’orario è importante.','Ponerse de acuerdo sobre el horario es importante.'],
['essere d’accordo','estar de acuerdo','Essere d’accordo non significa pensare allo stesso modo.','Estar de acuerdo no significa pensar de la misma manera.'],
['all’ultimo momento','en el último momento','Mi hai avvisato all’ultimo momento.','Me avisaste en el último momento.'],
['rinunciare a','renunciar a','Non voglio rinunciare a questa occasione.','No quiero renunciar a esta oportunidad.']
],[
['Lección 1: Reaccionar con cortesía','Explica que no puedes aceptar una invitación y sugiere otra posibilidad.','Purtroppo expresa una dificultad; magari introduce una posibilidad o propuesta tentativa.',[0,1],['it_a2_u6_v12']],
['Lección 2: Proponer y organizar','Propón una fecha y habla de organizar una actividad.','Proporre es irregular; vorrei + infinitivo suaviza una propuesta. Organizzare es regular en -are.',[2,3],['it_a2_u1_v01']],
['Lección 3: Aplazar por un imprevisto','Explica por qué hay que aplazar un plan.','Rimandare significa aplazar; imprevisto nombra algo no previsto que cambia los planes.',[4,5],['it_a2_u7_v04']],
['Lección 4: Compromisos y avisos','Comunica un compromiso y promete avisar a alguien.','Impegno es masculino; avvisare lleva un objeto directo: ti avviso (te aviso).',[6,7],['it_a2_u8_v10']],
['Lección 5: Llegar a un acuerdo','Negocia una hora, expresa acuerdo y explica si debes renunciar a un plan.','Mettersi d’accordo es pronominal; essere d’accordo expresa acuerdo; all’ultimo momento sitúa el aviso y rinunciare a rige la preposición a.',[8,9,10,11],['it_a2_u9_v04']]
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
const currentUnits = [u16,u17,u18];
const previousUnits = Object.values(root.GUARDI_CURRICULUM_BLOCKS.it.A2).flatMap(block => block.units || []);
ensureItalianA2LessonPractice(currentUnits, previousUnits);
root.GUARDI_CURRICULUM_BLOCKS.it.A2['16-18']={units:currentUnits};
})(typeof window!=='undefined'?window:globalThis);
