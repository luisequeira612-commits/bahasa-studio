(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const tr=(vocabId,prompt,answer)=>({vocabId,type:'translate_es_target',prompt,answer,answerLanguage:'it',explanation:'Traduce al italiano.'});
const mc=(vocabId,prompt,options,answer)=>({vocabId,type:'mc',prompt,options,answer,explanation:'Práctica estructural; pendiente de cotejo lingüístico.'});
const fill=(vocabId,prompt,answer)=>({vocabId,type:'fill',prompt,answer,acceptedAnswers:[answer],answerLanguage:'it',explanation:'Completa la frase.'});
const order=(vocabId,prompt,words,correctOrder)=>({vocabId,type:'order',prompt,words,correctOrder,explanation:'Ordena la frase.'});
const mask=(sentence,target)=>{const forms=[target,target.replace(/^(?:l['’]|il |lo |la |i |gli |le |un |uno |una )/i,'')];for(const form of forms){if(!form)continue;const i=sentence.toLocaleLowerCase('it').indexOf(form.toLocaleLowerCase('it'));if(i>=0)return sentence.slice(0,i)+'___'+sentence.slice(i+form.length);}return '___';};
const reviewAnswers={
'it_a2_u1_v04':'ogni giorno','it_a2_u1_v01':'di solito',
'it_a2_u5_v10':'preferire','it_a2_u5_v11':'stare meglio',
'it_a2_u7_v04':'il ritardo','it_a2_u9_v04':'il rimborso',
'it_a2_u11_v01':'il concerto','it_a2_u12_v08':'la durata'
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
 const orderWords=first.ex.split(' ');
 return {unitNumber:number,id:'it_a2_u'+number,title,desc,grammar,trap,vocab,lessons,exercises:[
  ...vocab.map(x=>tr(x.id,'Traduce «'+x.esp+'».',x.target)),
  order(first.id,'Ordena: «'+first.exEsp+'».',orderWords.slice().reverse(),orderWords),
  fill(second.id,'Completa: '+mask(second.ex,second.target),second.target),
  mc(third.id,'¿Qué significa «'+third.target+'»?',[third.esp,'una palabra distinta','ninguna de las anteriores'],0)
 ]};
}
const u13=makeUnit(13,'Unidad 13: Recuerdos de la infancia','Cuenta cómo eran tus rutinas y actividades cuando eras niño o niña y describe lugares y costumbres de aquella época.','Se introduce el imperfetto para hábitos y situaciones habituales del pasado: da bambino giocavo, andavo a scuola. Se usan marcadores temporales como da piccolo, quando ero piccolo y durante le vacanze.',{title:'Da bambino y da piccola',detail:'La expresión da bambino / da bambina cambia según quién habla. Para hábitos pasados se usa el imperfetto: da piccolo giocavo spesso.'},[
['da bambino','de niño','Da bambino giocavo nel cortile.','De niño jugaba en el patio.'],
['il giocattolo','el juguete','Il giocattolo era di legno.','Tenía muchos juguetes de madera.'],
['il cortile','el patio interior','Dopo scuola correvamo nel cortile.','Después de la escuela corríamos en el patio.'],
['la bicicletta','la bicicleta','Andavo a scuola in bicicletta.','Iba a la escuela en bicicleta.'],
['nascondino','el escondite','Giocavamo a nascondino con gli amici.','Jugábamos al escondite con los amigos.'],
['il compagno di classe','el compañero de clase','Un compagno di classe abitava vicino a me.','Un compañero de clase vivía cerca de mí.'],
['il doposcuola','la actividad extraescolar / cuidado después de clase','Dopo le lezioni restavo al doposcuola.','Después de las clases me quedaba en la actividad extraescolar.'],
['la merenda','la merienda','Dopo il gioco facevamo merenda.','Después de jugar merendábamos.'],
['il cartone animato','los dibujos animados','Guardavo un cartone animato ogni pomeriggio.','Veía dibujos animados cada tarde.'],
['andare a trovare','ir a visitar','Andare a trovare i nonni era una tradizione della domenica.','Los domingos íbamos a visitar a los abuelos.'],
['passare le vacanze','pasar las vacaciones','Passare le vacanze in montagna era una tradizione.','Pasaba las vacaciones en la montaña.'],
['avere l’abitudine di','tener la costumbre de','Avere l’abitudine di leggere prima di dormire è utile.','Tenía la costumbre de leer antes de dormir.']
],[
['Lección 1: Cuando era pequeño','Habla de la infancia y de los juguetes que tenías.','Da bambino introduce un marco temporal pasado; avere en imperfetto: avevo.',[0,1],['it_a2_u1_v04']],
['Lección 2: Juegos y lugares','Describe dónde jugabas y a qué jugabas.','Il cortile es un lugar; giocare a + juego: giocare a nascondino. El imperfetto expresa costumbres.',[2,3,4],['it_a2_u1_v01']],
['Lección 3: La escuela y los compañeros','Recuerda a tus compañeros y las actividades después de clase.','Compagno di classe es una expresión nominal; doposcuola nombra el tiempo o servicio después de las clases.',[5,6],['it_a2_u1_v04']],
['Lección 4: Meriendas y dibujos animados','Cuenta qué hacías después de jugar y qué veías por la tarde.','Merenda es femenino; cartone animato es masculino. El imperfetto describe acciones habituales: facevamo, guardavo.',[7,8],['it_a2_u1_v01']],
['Lección 5: Visitas y vacaciones','Describe visitas familiares y costumbres durante las vacaciones.','Andare a trovare y passare le vacanze se conjugan en imperfetto para hábitos pasados; avere l’abitudine di introduce una costumbre.',[9,10,11],['it_a2_u5_v10']]
]);
const u14=makeUnit(14,'Unidad 14: Cómo eran las personas','Describe el aspecto físico y el carácter de familiares y personas conocidas en el pasado.','Se amplía el imperfetto de essere y avere para descripciones: era alto, aveva i capelli ricci. Se practica la concordancia de adjetivos y la expresión assomigliare a.',{title:'Era y aveva describen el pasado',detail:'El imperfetto de essere es ero, eri, era…; el de avere es avevo, avevi, aveva… Se usan para describir características y estados en el pasado.'},[
['l’aspetto fisico','el aspecto físico','Il suo aspetto fisico era molto diverso.','De joven tenía un aspecto físico atlético.'],
['i capelli ricci','el pelo rizado','Aveva i capelli ricci e scuri.','Tenía el pelo rizado y oscuro.'],
['i capelli lisci','el pelo liso','Da bambina portava i capelli lisci.','De niña llevaba el pelo liso.'],
['gli occhi castani','los ojos castaños','Mia nonna aveva gli occhi castani.','Mi abuela tenía los ojos castaños.'],
['assomigliare a','parecerse a','Da piccolo volevo assomigliare a mio padre.','Me parecía mucho a mi padre.'],
['di statura media','de estatura media','Mio zio era di statura media.','Mi tío era de estatura media.'],
['robusto','corpulento / robusto','Da giovane era robusto.','De joven era corpulento.'],
['magro','delgado','Mio fratello era magro da bambino.','Mi hermano era delgado de niño.'],
['socievole','sociable','Mia madre era molto socievole.','Mi madre era muy sociable.'],
['riservato','reservado','Mio nonno era piuttosto riservato.','Mi abuelo era bastante reservado.'],
['generoso','generoso','Era una persona generosa.','Era una persona generosa.'],
['vivace','vivaz / lleno de energía','Da piccolo ero molto vivace.','De pequeño era muy vivaz.']
],[
['Lección 1: El aspecto físico','Describe de forma sencilla el aspecto de una persona.','Aspetto fisico es masculino; el imperfetto de avere describe rasgos: aveva…', [0,1],['it_a2_u5_v11']],
['Lección 2: Pelo y ojos','Describe el pelo y el color de los ojos.','Capelli es plural masculino; occhi también es plural masculino. Los adjetivos concuerdan: ricci, lisci, castani.',[2,3],['it_a2_u5_v10']],
['Lección 3: Parecidos familiares','Explica a quién se parecía una persona.','Assomigliare rige la preposición a: assomigliare a qualcuno. El imperfetto: assomigliavo, assomigliava.',[4,5],['it_a2_u1_v01']],
['Lección 4: Complexión y carácter','Describe la complexión y el carácter de alguien.','Robusto y magro concuerdan con el sustantivo; socievole y riservato describen el carácter.',[6,7,8],['it_a2_u5_v11']],
['Lección 5: Personalidad y energía','Recuerda cómo era una persona y cómo se comportaba.','Generoso y vivace son adjetivos; el imperfetto de essere permite describir estados y rasgos: era generoso, ero vivace.',[9,10,11],['it_a2_u5_v10']]
]);
const u15=makeUnit(15,'Unidad 15: Una historia en el pasado','Narra una anécdota sencilla y distingue el contexto de una acción puntual que interrumpe una situación habitual.','Se contrasta imperfetto (contexto, duración, hábito) con passato prossimo (evento terminado): Mentre camminavo, all’improvviso è successo qualcosa. Se usan conectores para ordenar los acontecimientos.',{title:'Mentre camminavo, è successo qualcosa',detail:'El imperfetto presenta el contexto en curso (camminavo); el passato prossimo presenta el hecho puntual (è successo).'},[
['mentre','mientras','Mentre studiavo, è suonato il telefono.','Mientras estudiaba, sonó el teléfono.'],
['all’improvviso','de repente','All’improvviso ha cominciato a piovere.','De repente empezó a llover.'],
['a un certo punto','en cierto momento','A un certo punto abbiamo sentito un rumore.','En cierto momento oímos un ruido.'],
['nel frattempo','mientras tanto','Nel frattempo aspettavo alla fermata.','Mientras tanto esperaba en la parada.'],
['per fortuna','por suerte','Per fortuna nessuno si è fatto male.','Por suerte nadie se hizo daño.'],
['per caso','por casualidad','Ho trovato le chiavi per caso.','Encontré las llaves por casualidad.'],
['succedere','suceder / ocurrir','Può succedere qualcosa di inaspettato.','¿Qué ocurrió ayer?'],
['accorgersi di','darse cuenta de','Accorgersi di un errore può essere difficile.','Me di cuenta del error.'],
['dimenticare','olvidar','Non voglio dimenticare l’indirizzo.','Había olvidado la dirección.'],
['ricordarsi di','acordarse de','Ricordarsi di un appuntamento è importante.','Me acordé de la cita.'],
['rimanere','quedarse / permanecer','Rimanere a casa per la pioggia è stata una scelta.','Nos quedamos en casa por la lluvia.'],
['alla fine','al final','Alla fine siamo tornati a casa.','Al final volvimos a casa.']
],[
['Lección 1: Dos acciones al mismo tiempo','Describe una acción en curso cuando ocurre otra.','Mentre introduce el contexto en imperfetto; el evento puntual suele ir en passato prossimo.',[0,1],['it_a2_u1_v04']],
['Lección 2: Un hecho inesperado','Ordena los momentos en que ocurre algo inesperado.','All’improvviso y a un certo punto sitúan un evento; ha cominciato y abbiamo sentito son passato prossimo.',[2,3],['it_a2_u7_v04']],
['Lección 3: Suerte y casualidad','Explica si algo ocurrió por suerte o por casualidad.','Per fortuna y per caso son expresiones adverbiales con significados distintos.',[4,5],['it_a2_u9_v04']],
['Lección 4: Darse cuenta y olvidar','Cuenta qué notaste y qué olvidaste.','Accorgersi di es pronominal; dimenticare es transitivo. Se contrastan mi sono accorto y ho dimenticato.',[6,7,8],['it_a2_u11_v01']],
['Lección 5: Recordar y terminar una historia','Explica qué recordaste, dónde te quedaste y cómo terminó la historia.','Ricordarsi di es pronominal; rimanere forma siamo rimasti; alla fine introduce el desenlace.',[9,10,11],['it_a2_u12_v08']]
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
const currentUnits = [u13,u14,u15];
const previousUnits = Object.values(root.GUARDI_CURRICULUM_BLOCKS.it.A2).flatMap(block => block.units || []);
ensureItalianA2LessonPractice(currentUnits, previousUnits);
root.GUARDI_CURRICULUM_BLOCKS.it.A2['13-15']={units:currentUnits};
})(typeof window!=='undefined'?window:globalThis);
