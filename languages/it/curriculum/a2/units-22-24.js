(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const tr=(vocabId,prompt,answer)=>({vocabId,type:'translate_es_target',prompt,answer,answerLanguage:'it',explanation:'Traduce al italiano.'});
const mc=(vocabId,prompt,options,answer)=>({vocabId,type:'mc',prompt,options,answer,explanation:'Práctica estructural; pendiente de cotejo lingüístico.'});
const fill=(vocabId,prompt,answer)=>({vocabId,type:'fill',prompt,answer,acceptedAnswers:[answer],answerLanguage:'it',explanation:'Completa la frase.'});
const order=(vocabId,prompt,words,correctOrder)=>({vocabId,type:'order',prompt,words,correctOrder,explanation:'Ordena la frase.'});
const mask=(sentence,target)=>{const forms=[target,target.replace(/^(?:l['’]|il |lo |la |i |gli |le |un |uno |una )/i,'')];for(const form of forms){if(!form)continue;const i=sentence.toLocaleLowerCase('it').indexOf(form.toLocaleLowerCase('it'));if(i>=0)return sentence.slice(0,i)+'___'+sentence.slice(i+form.length);}return '___';};
const reviewAnswers={
'it_a2_u16_v01':'il progetto','it_a2_u17_v01':'il passatempo',
'it_a2_u18_v01':'purtroppo','it_a2_u19_v02':'il cartello',
'it_a2_u20_v09':'la ricevuta','it_a2_u21_v01':'il messaggio vocale',
'it_a2_u12_v08':'la durata','it_a2_u15_v12':'alla fine',
'it_a2_u13_v01':'da bambino','it_a2_u7_v04':'il ritardo',
'it_a2_u19_v01':'l’avviso','it_a2_u21_v01':'il messaggio vocale',
'it_a2_u22_v01':'secondo me','it_a2_u22_v03':'il vantaggio','it_a2_u22_v05':'il motivo'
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
const u22=makeUnit(22,'Unidad 22: Opiniones y explicaciones','Expresa opiniones sencillas, explica razones y presenta ventajas y desventajas de una opción.','Se introducen subordinadas objetivas con che en estructuras frecuentes que llevan indicativo: so che…, è vero che…. Se usan conectores para añadir una explicación o contrastar dos ideas.',{title:'So che y è vero che',detail:'Che introduce una información que funciona como complemento: So che il negozio è chiuso; è vero che oggi piove. En estas estructuras se usa el indicativo.'},[
['secondo me','en mi opinión','Secondo me, questa soluzione è utile.','En mi opinión, esta solución es útil.'],
['dal mio punto di vista','desde mi punto de vista','Dal mio punto di vista, è meglio aspettare.','Desde mi punto de vista, es mejor esperar.'],
['il vantaggio','la ventaja','Il vantaggio principale è il prezzo.','La ventaja principal es el precio.'],
['lo svantaggio','la desventaja','Lo svantaggio è il tempo necessario.','La desventaja es el tiempo necesario.'],
['il motivo','el motivo / la razón','Non conosco il motivo del ritardo.','No conozco el motivo del retraso.'],
['infatti','de hecho / en efecto','Infatti, il negozio è già chiuso.','De hecho, la tienda ya está cerrada.'],
['invece','en cambio','Io preferisco il treno; tu, invece, l’autobus.','Yo prefiero el tren; tú, en cambio, el autobús.'],
['per esempio','por ejemplo','Per esempio, possiamo partire domani.','Por ejemplo, podemos salir mañana.'],
['dipendere da','depender de','Dipendere dalla stagione è normale.','Depender de la temporada es normal.'],
['la scelta','la elección','La scelta è personale.','La elección es personal.'],
['essere utile','ser útil','Essere utile agli altri è importante.','Ser útil a los demás es importante.'],
['essere necessario','ser necesario','Può essere necessario aspettare.','Puede ser necesario esperar.']
],[
['Lección 1: Dar una opinión','Expresa una opinión y explica desde qué punto de vista hablas.','Secondo me y dal mio punto di vista introducen opiniones personales.',[0,1],['it_a2_u16_v01']],
['Lección 2: Ventajas y desventajas','Compara dos opciones y menciona una ventaja y una desventaja.','Vantaggio es masculino; svantaggio también. Se usan para comparar alternativas.',[2,3],['it_a2_u17_v01']],
['Lección 3: Explicar motivos','Explica una razón y añade información que la confirma.','Motivo es masculino; infatti introduce una explicación o confirmación.',[4,5],['it_a2_u18_v01']],
['Lección 4: Contrastar y dar ejemplos','Contrasta dos preferencias y ofrece un ejemplo.','Invece marca contraste; per esempio introduce un caso concreto.',[6,7],['it_a2_u15_v12']],
['Lección 5: Elecciones y necesidades','Explica de qué depende una elección y qué puede ser útil o necesario.','Dipendere da rige da; essere utile y essere necessario se combinan con infinitivo o sustantivo.',[8,9,10,11],['it_a2_u16_v01']]
]);
const u23=makeUnit(23,'Unidad 23: Experiencias y posibilidades','Habla de experiencias personales, intenciones futuras y situaciones hipotéticas sencillas.','Se practican hipótesis reales con se + presente: Se ho tempo, vado al mare. Se reconocen relativas con che como sujeto: conosco una persona che parla italiano. Se amplían expresiones de intención y posibilidad.',{title:'Se + presente',detail:'Para una condición posible y real se puede usar se + presente, seguido de presente: Se ho tempo, vado al cinema. No hace falta el congiuntivo en esta estructura.'},[
['l’esperienza','la experiencia','L’esperienza è stata positiva.','La experiencia fue positiva.'],
['forse','quizá / tal vez','Forse possiamo partire domani.','Quizá podemos salir mañana.'],
['probabilmente','probablemente','Probabilmente arriva più tardi.','Probablemente llega más tarde.'],
['in futuro','en el futuro','In futuro vorrei viaggiare di più.','En el futuro quisiera viajar más.'],
['avere intenzione di','tener intención de','Avere intenzione di cambiare lavoro richiede coraggio.','Tener intención de cambiar de trabajo requiere valor.'],
['decidere di','decidir','Decidere di restare a casa non è facile.','Decidir quedarse en casa no es fácil.'],
['provare a','intentar','Provare a parlare italiano ogni giorno è utile.','Intentar hablar italiano cada día es útil.'],
['sembrare','parecer','Può sembrare difficile all’inizio.','Puede parecer difícil al principio.'],
['la possibilità','la posibilidad','C’è la possibilità di cambiare data.','Existe la posibilidad de cambiar la fecha.'],
['essere sicuro di','estar seguro de','Essere sicuro di una scelta è importante.','Estar seguro de una elección es importante.'],
['scegliere','elegir','Scegliere con calma è meglio.','Elegir con calma es mejor.'],
['avere voglia di','tener ganas de','Avere voglia di imparare aiuta a continuare.','Tener ganas de aprender ayuda a continuar.']
],[
['Lección 1: Experiencias y posibilidades','Describe una experiencia y expresa una posibilidad.','Esperienza es femenino; forse introduce una posibilidad no segura.',[0,1],['it_a2_u12_v08']],
['Lección 2: Probabilidad y futuro','Expresa qué probablemente ocurrirá y qué te gustaría hacer en el futuro.','Probabilmente expresa una probabilidad; in futuro sitúa un plan en el tiempo.',[2,3],['it_a2_u15_v12']],
['Lección 3: Intenciones y decisiones','Explica qué tienes intención de hacer y qué decides hacer.','Avere intenzione di y decidere di se combinan con infinitivo.',[4,5],['it_a2_u16_v01']],
['Lección 4: Intentar y parecer','Explica qué intentas hacer y cómo puede parecer una situación.','Provare a rige infinitivo; sembrare puede ir seguido de adjetivo o infinitivo.',[6,7],['it_a2_u18_v01']],
['Lección 5: Elegir y tener ganas','Habla de posibilidades, seguridad y deseos.','Possibilità es femenino; essere sicuro di y avere voglia di se combinan con sustantivo o infinitivo.',[8,9,10,11],['it_a2_u17_v01']]
]);
const u24=makeUnit(24,'Unidad 24: Proyecto integrado y repaso A2','Recoge información, presenta opiniones y experiencias y prepara una conclusión breve con vocabulario de todo el nivel.','Integra subordinadas con che, hipótesis sencillas con se, passato prossimo e imperfetto, expresiones de opinión y vocabulario de trámites, ocio, viajes y comunicación.',{title:'Un proyecto breve con estructura clara',detail:'Un proyecto A2 puede incluir una pregunta, algunas respuestas, una comparación sencilla y una conclusión. Se valora la claridad y el uso comprensible de estructuras ya estudiadas.'},[
['il questionario','el cuestionario','Il questionario contiene dieci domande.','El cuestionario contiene diez preguntas.'],
['la domanda aperta','la pregunta abierta','La domanda aperta permette una risposta personale.','La pregunta abierta permite una respuesta personal.'],
['il sondaggio','la encuesta','Il sondaggio è anonimo.','La encuesta es anónima.'],
['raccogliere dati','recopilar datos','Raccogliere dati richiede attenzione.','Recopilar datos requiere atención.'],
['confrontare','comparar','Confrontare le risposte è utile.','Comparar las respuestas es útil.'],
['l’opinione personale','la opinión personal','L’opinione personale è importante.','La opinión personal es importante.'],
['il consiglio pratico','el consejo práctico','Un consiglio pratico può aiutare.','Un consejo práctico puede ayudar.'],
['il riassunto','el resumen','Il riassunto è breve.','El resumen es breve.'],
['la conclusione','la conclusión','La conclusione presenta il risultato.','La conclusión presenta el resultado.'],
['il tema principale','el tema principal','Il tema principale è il tempo libero.','El tema principal es el tiempo libre.'],
['il lavoro di gruppo','el trabajo en grupo','Il lavoro di gruppo richiede collaborazione.','El trabajo en grupo requiere colaboración.'],
['la risposta dettagliata','la respuesta detallada','La risposta dettagliata spiega il motivo.','La respuesta detallada explica el motivo.']
],[
['Lección 1: Preparar preguntas','Prepara preguntas para recoger opiniones y respuestas.','Questionario es masculino; domanda aperta es femenino. Una pregunta abierta permite respuestas personales.',[0,1],['it_a2_u22_v01']],
['Lección 2: Hacer una encuesta','Explica el propósito de una encuesta y cómo recoger datos.','Sondaggio es masculino; raccogliere dati se usa para obtener información.',[2,3],['it_a2_u19_v01']],
['Lección 3: Comparar respuestas','Compara respuestas y presenta una opinión personal.','Confrontare es un infinitivo; opinione personale es una expresión nominal femenina.',[4,5],['it_a2_u22_v03']],
['Lección 4: Resumir y concluir','Prepara un resumen y una conclusión breve.','Riassunto es masculino; conclusione es femenino. La conclusión recoge la idea final.',[6,7,8],['it_a2_u22_v05']],
['Lección 5: Presentar el proyecto','Explica el tema principal, el trabajo en grupo y una respuesta detallada.','Tema principale y lavoro di gruppo permiten organizar una presentación; risposta dettagliata desarrolla una idea.',[9,10,11],['it_a2_u21_v01']]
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
const currentUnits = [u22,u23,u24];
const previousUnits = Object.values(root.GUARDI_CURRICULUM_BLOCKS.it.A2).flatMap(block => block.units || []);
ensureItalianA2LessonPractice(currentUnits, previousUnits);
root.GUARDI_CURRICULUM_BLOCKS.it.A2['22-24']={units:currentUnits};
})(typeof window!=='undefined'?window:globalThis);
