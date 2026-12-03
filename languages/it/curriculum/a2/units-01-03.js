(function(root){
'use strict';
const v=(id,target,esp,ex,exEsp)=>({id,target,esp,ex,exEsp,verification:{status:'not_checked',sources:[]}});
const mc=(vocabId,prompt,options,answer)=>({vocabId,type:'mc',prompt,options,answer,explanation:'Práctica estructural; pendiente de cotejo lingüístico.'});
const tr=(vocabId,prompt,answer)=>({vocabId,type:'translate_es_target',prompt,answer,answerLanguage:'it',explanation:'Traduce al italiano.'});
const fill=(vocabId,prompt,answer)=>({vocabId,type:'fill',prompt,answer,acceptedAnswers:[answer],answerLanguage:'it',explanation:'Completa la frase con la forma italiana adecuada.'});
const order=(vocabId,prompt,words,correctOrder)=>({vocabId,type:'order',prompt,words,correctOrder,explanation:'Construye la frase con los tokens disponibles.'});
const lesson=(title,objective,grammar,vocabIds,reviewVocabIds,exercises)=>({title,objective,grammar,vocabIds,reviewVocabIds,exercises});

const u1=[
v('it_a2_u1_v01','di solito','normalmente / por lo general','Di solito mi sveglio alle sette.','Normalmente me despierto a las siete.'),
v('it_a2_u1_v02','spesso','a menudo','Spesso faccio colazione a casa.','A menudo desayuno en casa.'),
v('it_a2_u1_v03','raramente','rara vez','Raramente torno tardi.','Rara vez regreso tarde.'),
v('it_a2_u1_v04','ogni giorno','todos los días','Ogni giorno studio italiano.','Todos los días estudio italiano.'),
v('it_a2_u1_v05','svegliarsi','despertarse','Mi sveglio alle sette.','Me despierto a las siete.'),
v('it_a2_u1_v06','prepararsi','prepararse / arreglarse','Mi preparo per uscire.','Me preparo para salir.'),
v('it_a2_u1_v07','fare colazione','desayunar','Faccio colazione alle otto.','Desayuno a las ocho.'),
v('it_a2_u1_v08','fare la doccia','ducharse / darse una ducha','Faccio la doccia al mattino.','Me ducho por la mañana.'),
v('it_a2_u1_v09','uscire di casa','salir de casa','Esco di casa alle otto.','Salgo de casa a las ocho.'),
v('it_a2_u1_v10','tornare a casa','volver a casa','Torno a casa nel pomeriggio.','Vuelvo a casa por la tarde.'),
v('it_a2_u1_v11','prima','antes / primero','Prima faccio colazione, poi esco.','Primero desayuno y después salgo.'),
v('it_a2_u1_v12','dopo','después','Dopo il lavoro torno a casa.','Después del trabajo vuelvo a casa.')
];
const u2=[
v('it_a2_u2_v01','riordinare','ordenar / poner en orden','Riordino il soggiorno ogni sabato.','Ordeno la sala todos los sábados.'),
v('it_a2_u2_v02','pulire','limpiar','Pulisco la cucina.','Limpio la cocina.'),
v('it_a2_u2_v03','lavare i piatti','lavar los platos','Lavo i piatti dopo cena.','Lavo los platos después de cenar.'),
v('it_a2_u2_v04','fare il bucato','hacer la colada','Faccio il bucato il lunedì.','Hago la colada el lunes.'),
v('it_a2_u2_v05','stendere i panni','tender la ropa','Stendo i panni sul balcone.','Tiendo la ropa en el balcón.'),
v('it_a2_u2_v06','stirare','planchar','Stiro le camicie.','Plancho las camisas.'),
v('it_a2_u2_v07','spazzare','barrer','Spazzo il pavimento.','Barro el suelo.'),
v('it_a2_u2_v08','passare l’aspirapolvere','pasar la aspiradora','Passo l’aspirapolvere nel soggiorno.','Paso la aspiradora en la sala.'),
v('it_a2_u2_v09','il soggiorno','la sala / el salón','Il soggiorno è luminoso.','La sala es luminosa.'),
v('it_a2_u2_v10','la cucina','la cocina','La cucina è pulita.','La cocina está limpia.'),
v('it_a2_u2_v11','il balcone','el balcón','Il balcone è piccolo.','El balcón es pequeño.'),
v('it_a2_u2_v12','il pavimento','el suelo / el piso','Il pavimento della cucina è pulito.','El suelo de la cocina está limpio.')
];
const u3=[
v('it_a2_u3_v01','il quartiere','el barrio','Il mio quartiere è tranquillo.','Mi barrio es tranquilo.'),
v('it_a2_u3_v02','la farmacia','la farmacia','La farmacia è vicino alla piazza.','La farmacia está cerca de la plaza.'),
v('it_a2_u3_v03','l’ufficio postale','la oficina de correos','L’ufficio postale apre alle nove.','La oficina de correos abre a las nueve.'),
v('it_a2_u3_v04','il municipio','el ayuntamiento','Il municipio è in centro.','El ayuntamiento está en el centro.'),
v('it_a2_u3_v05','la biblioteca','la biblioteca','La biblioteca è accanto alla scuola.','La biblioteca está al lado de la escuela.'),
v('it_a2_u3_v06','la fermata dell’autobus','la parada del autobús','La fermata dell’autobus è qui.','La parada del autobús está aquí.'),
v('it_a2_u3_v07','la piazza','la plaza','Ci incontriamo in piazza.','Nos encontramos en la plaza.'),
v('it_a2_u3_v08','la banca','el banco','La banca è lontana da casa.','El banco está lejos de casa.'),
v('it_a2_u3_v09','vicino a','cerca de','Abito vicino alla biblioteca.','Vivo cerca de la biblioteca.'),
v('it_a2_u3_v10','lontano da','lejos de','La banca è lontana da qui.','El banco está lejos de aquí.'),
v('it_a2_u3_v11','si può','se puede','Qui si può pagare con la carta.','Aquí se puede pagar con tarjeta.'),
v('it_a2_u3_v12','si compra','se compra','In farmacia si compra una medicina.','En la farmacia se compra un medicamento.')
];

const unit1={
unitNumber:1,id:'it_a2_u1',title:'Unidad 1: Rutinas y frecuencia',
desc:'Describe hábitos cotidianos y expresa con qué frecuencia realizas actividades.',
grammar:'Los adverbios di solito, spesso y raramente suelen colocarse antes del verbo conjugado; ogni giorno funciona como expresión temporal. Se recuperan verbos reflexivos frecuentes en presente.',
trap:{title:'No confundas spesso y sempre',detail:'Spesso significa «a menudo», no «siempre». Raramente indica una frecuencia baja.'},
vocab:u1,
lessons:[
lesson('Lección 1: Frecuencia cotidiana','Expresa si una actividad ocurre normalmente, a menudo o rara vez.','Di solito, spesso y raramente modifican la frecuencia de la acción; se colocan normalmente antes del verbo conjugado.',u1.slice(0,3).map(x=>x.id),[],[
mc(u1[0].id,'¿Qué significa di solito?',['normalmente','rara vez','después'],0),
mc(u1[1].id,'¿Qué significa spesso?',['a menudo','nunca','primero'],0),
tr(u1[2].id,'Traduce «rara vez».','raramente')
]),
lesson('Lección 2: Hábitos diarios','Habla de actividades que haces todos los días.','Ogni giorno indica frecuencia diaria y suele aparecer al inicio o al final de la oración.',[u1[3].id,u1[4].id,u1[5].id],[],[
tr(u1[3].id,'Traduce «todos los días».','ogni giorno'),
mc(u1[4].id,'¿Qué significa svegliarsi?',['despertarse','acostarse','salir'],0),
fill(u1[5].id,'Completa: Mi ___ per uscire.','preparo'),
order(u1[3].id,'Ordena: «Todos los días estudio italiano».',['italiano','Ogni','studio','giorno'],['Ogni','giorno','studio','italiano'])
]),
lesson('Lección 3: La mañana','Describe el desayuno y la ducha en tu rutina.','Fare colazione y fare la doccia son expresiones verbales frecuentes; el artículo forma parte de la expresión fare la doccia.',[u1[6].id,u1[7].id],[],[
mc(u1[6].id,'¿Qué significa fare colazione?',['desayunar','prepararse','volver a casa'],0),
tr(u1[7].id,'Traduce «ducharse».','fare la doccia'),
fill(u1[6].id,'Completa: Faccio ___ alle otto.','colazione')
]),
lesson('Lección 4: Salir y volver','Expresa cuándo sales de casa y cuándo regresas.','Uscire di casa y tornare a casa son expresiones habituales para describir desplazamientos de la rutina.',[u1[8].id,u1[9].id],[u1[3].id],[ 
tr(u1[8].id,'Traduce «salir de casa».','uscire di casa'),
mc(u1[9].id,'¿Qué significa tornare a casa?',['volver a casa','salir de casa','hacer la colada'],0),
mc(u1[3].id,'¿Qué expresión significa «todos los días»?',['ogni giorno','dopo','raramente'],0)
]),
lesson('Lección 5: Ordenar la rutina','Cuenta una secuencia sencilla usando prima y dopo.','Prima introduce lo que ocurre primero; dopo presenta la acción posterior. Pueden ordenar dos o más acciones.',[u1[10].id,u1[11].id],[u1[6].id,u1[8].id],[ 
mc(u1[10].id,'¿Qué significa prima en una secuencia?',['primero / antes','después','a menudo'],0),
tr(u1[11].id,'Traduce «después».','dopo'),
order(u1[10].id,'Ordena: «Primero desayuno y después salgo».',['poi','Prima','faccio','colazione','esco'],['Prima','faccio','colazione','poi','esco']),
mc(u1[8].id,'¿Qué expresión significa «salgo de casa»?',['esco di casa','torno a casa','mi preparo'],0),
mc(u1[6].id,'¿Qué significa fare colazione?',['desayunar','ducharse','volver a casa'],0)
])
],
exercises:[
mc(u1[0].id,'¿Qué significa di solito?',['normalmente','rara vez','después'],0),
mc(u1[1].id,'¿Qué significa spesso?',['a menudo','nunca','primero'],0),
tr(u1[2].id,'Traduce «rara vez».','raramente'),
tr(u1[3].id,'Traduce «todos los días».','ogni giorno'),
mc(u1[4].id,'¿Qué significa svegliarsi?',['despertarse','acostarse','salir'],0),
fill(u1[5].id,'Completa: Mi ___ per uscire.','preparo'),
tr(u1[6].id,'Traduce «desayunar».','fare colazione'),
tr(u1[7].id,'Traduce «ducharse».','fare la doccia'),
tr(u1[8].id,'Traduce «salir de casa».','uscire di casa'),
tr(u1[9].id,'Traduce «volver a casa».','tornare a casa'),
mc(u1[10].id,'¿Qué significa prima?',['primero / antes','después','a menudo'],0),
tr(u1[11].id,'Traduce «después».','dopo'),
order(u1[3].id,'Ordena: «Todos los días estudio italiano».',['italiano','Ogni','studio','giorno'],['Ogni','giorno','studio','italiano']),
fill(u1[6].id,'Completa: Faccio ___ alle otto.','colazione'),
mc(u1[8].id,'¿Qué expresión significa «salgo de casa»?',['esco di casa','torno a casa','mi preparo'],0)
]
};

const unit2={
unitNumber:2,id:'it_a2_u2',title:'Unidad 2: Tareas domésticas y espacios de la casa',
desc:'Habla de las tareas domésticas y describe dónde se realizan.',
grammar:'Se consolida el acuerdo entre sustantivo y adjetivo. Las preposiciones articuladas combinan una preposición con el artículo: di + la = della, in + il = nel, su + il = sul.',
trap:{title:'La preposición se une al artículo',detail:'En il pavimento della cucina, di + la se contrae en della. En sul balcone, su + il forma sul.'},
vocab:u2,
lessons:[
lesson('Lección 1: Ordenar y limpiar','Nombra las tareas de ordenar y limpiar la casa.','Riordinare y pulire son infinitivos regulares en -are; en presente: riordino, pulisco.',u2.slice(0,2).map(x=>x.id),[u1[0].id],[ 
tr(u2[0].id,'Traduce «ordenar / poner en orden».','riordinare'),
tr(u2[1].id,'Traduce «limpiar».','pulire'),
mc(u1[0].id,'¿Qué significa di solito?',['normalmente','rara vez','después'],0)
]),
lesson('Lección 2: La ropa y los platos','Describe tareas domésticas frecuentes.','Lavare i piatti y fare il bucato son expresiones de uso cotidiano; el artículo de il bucato forma parte de la expresión.',u2.slice(2,5).map(x=>x.id),[],[
tr(u2[2].id,'Traduce «lavar los platos».','lavare i piatti'),
tr(u2[3].id,'Traduce «hacer la colada».','fare il bucato'),
fill(u2[4].id,'Completa: Stendo i panni ___ balcone.','sul')
]),
lesson('Lección 3: Otras tareas','Habla de planchar, barrer y pasar la aspiradora.','Los verbos stirare y spazzare describen tareas concretas; passare l’aspirapolvere es una expresión verbal fija.',u2.slice(5,8).map(x=>x.id),[u2[2].id],[ 
tr(u2[5].id,'Traduce «planchar».','stirare'),
tr(u2[6].id,'Traduce «barrer».','spazzare'),
tr(u2[7].id,'Traduce «pasar la aspiradora».','passare l’aspirapolvere'),
mc(u2[2].id,'¿Qué significa lavare i piatti?',['lavar los platos','planchar','barrer'],0)
]),
lesson('Lección 4: Habitaciones y superficies','Identifica espacios de la casa y describe sus características.','El adjetivo concuerda con el sustantivo: il soggiorno è luminoso; la cucina è pulita. Della combina di + la.',u2.slice(8,12).map(x=>x.id),[u2[0].id],[ 
mc(u2[8].id,'¿Qué significa il soggiorno?',['la sala','el balcón','el suelo'],0),
tr(u2[9].id,'Traduce «la cocina».','la cucina'),
tr(u2[10].id,'Traduce «el balcón».','il balcone'),
fill(u2[11].id,'Completa: Il pavimento ___ cucina è pulito.','della'),
mc(u2[0].id,'¿Qué significa riordinare?',['ordenar / poner en orden','limpiar','planchar'],0)
]),
lesson('Lección 5: Dónde se hacen las tareas','Relaciona tareas y espacios con preposiciones articuladas.','Nel combina in + il; sul combina su + il; della combina di + la. Observa la contracción junto al artículo.',[],[u2[7].id,u2[9].id],[ 
fill(u2[7].id,'Completa: Passo l’aspirapolvere ___ soggiorno.','nel'),
fill(u2[4].id,'Completa: Stendo i panni ___ balcone.','sul'),
order(u2[11].id,'Ordena: «El suelo de la cocina está limpio».',['pulito','Il','della','cucina','pavimento','è'],['Il','pavimento','della','cucina','è','pulito']),
mc(u2[8].id,'¿Qué significa il soggiorno?',['la sala','el balcón','el suelo'],0),
mc(u2[9].id,'¿Qué significa la cucina?',['la cocina','la sala','el suelo'],0)
])
],
exercises:[
tr(u2[0].id,'Traduce «ordenar / poner en orden».','riordinare'),
tr(u2[1].id,'Traduce «limpiar».','pulire'),
tr(u2[2].id,'Traduce «lavar los platos».','lavare i piatti'),
tr(u2[3].id,'Traduce «hacer la colada».','fare il bucato'),
fill(u2[4].id,'Completa: Stendo i panni ___ balcone.','sul'),
tr(u2[5].id,'Traduce «planchar».','stirare'),
tr(u2[6].id,'Traduce «barrer».','spazzare'),
tr(u2[7].id,'Traduce «pasar la aspiradora».','passare l’aspirapolvere'),
mc(u2[8].id,'¿Qué significa il soggiorno?',['la sala','el balcón','el suelo'],0),
tr(u2[9].id,'Traduce «la cocina».','la cucina'),
tr(u2[10].id,'Traduce «el balcón».','il balcone'),
fill(u2[11].id,'Completa: Il pavimento ___ cucina è pulito.','della'),
fill(u2[7].id,'Completa: Passo l’aspirapolvere ___ soggiorno.','nel'),
order(u2[11].id,'Ordena: «El suelo de la cocina está limpio».',['pulito','Il','della','cucina','pavimento','è'],['Il','pavimento','della','cucina','è','pulito']),
mc(u1[10].id,'¿Qué significa prima?',['primero / antes','después','a menudo'],0)
]
};

const unit3={
unitNumber:3,id:'it_a2_u3',title:'Unidad 3: El barrio y los servicios locales',
desc:'Describe lugares del barrio, indica su ubicación y reconoce instrucciones impersonales sencillas.',
grammar:'Vicino a y lontano da expresan proximidad. Se reconoce si impersonale en avisos como Qui si può pagare y In farmacia si compra una medicina; en este bloque se prioriza la comprensión.',
trap:{title:'Si impersonale no identifica a una persona',detail:'En Qui si può pagare con la carta, si presenta una posibilidad general: «aquí se puede pagar con tarjeta».'},
vocab:u3,
lessons:[
lesson('Lección 1: Mi barrio','Describe el barrio y localiza lugares comunes.','Quartiere es masculino singular. Para describirlo se pueden combinar essere y adjetivos concordados.',u3.slice(0,2).map(x=>x.id),[u2[8].id],[ 
tr(u3[0].id,'Traduce «el barrio».','il quartiere'),
tr(u3[1].id,'Traduce «la farmacia».','la farmacia'),
mc(u2[8].id,'¿Qué significa il soggiorno?',['la sala','el balcón','el suelo'],0)
]),
lesson('Lección 2: Servicios del barrio','Reconoce oficinas y servicios públicos.','Los nombres de servicios suelen aparecer con artículo: l’ufficio postale, il municipio, la biblioteca.',u3.slice(2,5).map(x=>x.id),[],[
tr(u3[2].id,'Traduce «la oficina de correos».','l’ufficio postale'),
tr(u3[3].id,'Traduce «el ayuntamiento».','il municipio'),
tr(u3[4].id,'Traduce «la biblioteca».','la biblioteca')
]),
lesson('Lección 3: Transporte y espacios públicos','Identifica paradas, plazas y bancos.','La fermata dell’autobus contiene la contracción dell’ (di + l’); in piazza es una expresión locativa frecuente.',u3.slice(5,8).map(x=>x.id),[u1[8].id],[ 
tr(u3[5].id,'Traduce «la parada del autobús».','la fermata dell’autobus'),
tr(u3[6].id,'Traduce «la plaza».','la piazza'),
tr(u3[7].id,'Traduce «el banco».','la banca'),
mc(u1[8].id,'¿Qué significa uscire di casa?',['salir de casa','volver a casa','desayunar'],0)
]),
lesson('Lección 4: Cerca y lejos','Indica la ubicación de los servicios.','Vicino a y lontano da se combinan con nombres de lugares; ante un artículo, la preposición puede formar una contracción: vicino alla biblioteca.',u3.slice(8,10).map(x=>x.id),[u2[10].id],[ 
tr(u3[8].id,'Traduce «cerca de».','vicino a'),
tr(u3[9].id,'Traduce «lejos de».','lontano da'),
fill(u3[8].id,'Completa: Abito ___ biblioteca.','vicino alla'),
mc(u2[10].id,'¿Qué significa il balcone?',['el balcón','la cocina','la plaza'],0)
]),
lesson('Lección 5: Servicios y avisos','Comprende avisos sencillos con si impersonale.','Si può expresa una posibilidad general («se puede»); si compra indica una acción habitual sin mencionar quién la realiza. Se prioriza reconocer estas formas en avisos.',[u3[10].id,u3[11].id],[],[ 
tr(u3[10].id,'Traduce «se puede».','si può'),
tr(u3[11].id,'Traduce «se compra».','si compra'),
mc(u3[10].id,'En «Qui si può pagare», ¿qué expresa si può?',['una posibilidad general','una persona concreta','una acción pasada'],0),
mc(u3[1].id,'¿Qué significa la farmacia?',['la farmacia','la biblioteca','el ayuntamiento'],0),
mc(u3[2].id,'¿Qué significa l’ufficio postale?',['la oficina de correos','la plaza','el banco'],0),
order(u3[10].id,'Ordena: «Aquí se puede pagar con tarjeta».',['con','pagare','Qui','si','può','la carta'],['Qui','si','può','pagare','con','la carta'])
])
],
exercises:[
tr(u3[0].id,'Traduce «el barrio».','il quartiere'),
tr(u3[1].id,'Traduce «la farmacia».','la farmacia'),
tr(u3[2].id,'Traduce «la oficina de correos».','l’ufficio postale'),
tr(u3[3].id,'Traduce «el ayuntamiento».','il municipio'),
tr(u3[4].id,'Traduce «la biblioteca».','la biblioteca'),
tr(u3[5].id,'Traduce «la parada del autobús».','la fermata dell’autobus'),
tr(u3[6].id,'Traduce «la plaza».','la piazza'),
tr(u3[7].id,'Traduce «el banco».','la banca'),
tr(u3[8].id,'Traduce «cerca de».','vicino a'),
tr(u3[9].id,'Traduce «lejos de».','lontano da'),
tr(u3[10].id,'Traduce «se puede».','si può'),
tr(u3[11].id,'Traduce «se compra».','si compra'),
fill(u3[8].id,'Completa: Abito ___ biblioteca.','vicino alla'),
mc(u3[10].id,'En «Qui si può pagare», ¿qué expresa si può?',['una posibilidad general','una persona concreta','una acción pasada'],0),
order(u3[10].id,'Ordena: «Aquí se puede pagar con tarjeta».',['con','pagare','Qui','si','può','la carta'],['Qui','si','può','pagare','con','la carta'])
]
};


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
root.GUARDI_CURRICULUM_BLOCKS['it']=root.GUARDI_CURRICULUM_BLOCKS['it']||{};
root.GUARDI_CURRICULUM_BLOCKS['it'].A2=root.GUARDI_CURRICULUM_BLOCKS['it'].A2||{};
const currentUnits = [unit1,unit2,unit3];
const previousUnits = Object.values(root.GUARDI_CURRICULUM_BLOCKS.it.A2).flatMap(block => block.units || []);
ensureItalianA2LessonPractice(currentUnits, previousUnits);
root.GUARDI_CURRICULUM_BLOCKS.it.A2['01-03']={units:currentUnits};
})(typeof window!=='undefined'?window:globalThis);
