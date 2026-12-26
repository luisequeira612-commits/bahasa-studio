(function (root) {
    'use strict';
    /** @typedef {{ id: string, level: 'A1' | 'A2', title: string, situation: string, checklist: string[], example: string, vocabulary?: string[] }} GuardiWritingPracticeTask */
    /** @type {GuardiWritingPracticeTask[]} */
    const tasks = [
        {
            id: 'profile',
            level: 'A1',
            title: 'Un pequeño perfil de una amistad',
            situation: 'Escribe un perfil breve de una persona que conoces. Incluye su nombre, dos características físicas o de personalidad y una afición. Intenta escribir tres o cuatro frases.',
            checklist: ['Mencioné quién es la persona y cómo se llama.', 'Incluí al menos dos características.', 'Añadí una afición o actividad que le gusta.', 'Separé las ideas en frases claras.'],
            example: 'Meu amigo se chama Rina. Ele é alto e simpático. Tem cabelos longos. Gosta de ler livros.'
        },
        {
            id: 'travel',
            level: 'A1',
            title: 'Mi diario de viaje',
            situation: 'Imagina que acabas de llegar a una ciudad. Escribe una nota breve sobre dónde estás, cuándo llegaste, qué llevas y adónde irás después. Intenta escribir tres o cuatro frases.',
            checklist: ['Dije dónde estoy.', 'Mencioné cuándo llegué o cuándo saldré.', 'Incluí un objeto de viaje o equipaje.', 'Expliqué cuál será mi siguiente destino.'],
            example: 'Hoje estou no hotel. Cheguei às três. Minha mala está no quarto. Amanhã vou à praia de ônibus.'
        },
        {
            id: 'directions',
            level: 'A1',
            title: 'Una nota para indicar el camino',
            situation: 'Un amigo quiere visitar una tienda cerca de tu casa. Escríbele indicaciones sencillas: por dónde caminar, dónde girar y qué lugar verá. Intenta escribir tres o cuatro frases.',
            checklist: ['Indiqué desde dónde debe empezar.', 'Usé una instrucción para seguir o girar.', 'Mencioné izquierda o derecha.', 'Expliqué qué lugar encontrará.'],
            example: 'Saindo da minha casa, siga em frente. Vire à esquerda na avenida principal. A loja fica à direita, perto da escola.'
        },
        {
            id: 'study-day',
            level: 'A1',
            title: 'Mi día de estudio',
            situation: 'Escribe una nota breve sobre tu rutina de estudio. Di cuándo estudias, qué haces y dónde. Intenta escribir tres o cuatro frases.',
            checklist: ['Dije cuándo estudio.', 'Mencioné qué materia o idioma estudio.', 'Incluí una actividad de lectura o escritura.', 'Organicé las ideas en frases sencillas.'],
            example: 'Estudo português todas as manhãs. Leio um livro em casa. Depois, escrevo algumas frases. À noite, reviso a lição.'
        },
        {
            id: 'budget',
            level: 'A2',
            title: 'Mi presupuesto personal',
            situation: 'Explica cómo organizas tu presupuesto: qué registras, qué priorizas y para qué ahorras. Intenta escribir cinco a siete frases y conecta tus ideas.',
            vocabulary: ['orçamento', 'mês', 'receitas', 'despesas', 'anotar', 'economizar', 'fundo de emergência', 'necessidades', 'prioridade', 'desperdício'],
            checklist: ['Expliqué cuál es mi presupuesto.', 'Mencioné ingresos y gastos.', 'Dije para qué ahorro.', 'Expliqué qué considero una prioridad.', 'Conecté las ideas en cinco a siete frases.'],
            example: 'Tenho um orçamento para este mês. Anoto minhas receitas e despesas. Economizo para um fundo de emergência. Priorizo as necessidades. Gastos desnecessários não são uma prioridade.'
        },
        {
            id: 'online-meeting',
            level: 'A2',
            title: 'Una reunión de trabajo en línea',
            situation: 'Describe una reunión en línea desde el inicio hasta el final. Menciona las herramientas que utilizas, los archivos que compartes y qué haces después. Intenta escribir cinco a siete frases.',
            vocabulary: ['reunião on-line', 'videoconferência', 'compartilhar a tela', 'documento colaborativo', 'link', 'anexo', 'enviar', 'baixar', 'armazenamento em nuvem', 'atualização'],
            checklist: ['Expliqué cuándo y por qué hay una reunión.', 'Mencioné la videoconferencia.', 'Describí cómo comparto pantalla o documentos.', 'Incluí un enlace o archivo adjunto.', 'Conté qué hago después de la reunión.'],
            example: 'Hoje temos uma reunião on-line. Usamos videoconferência. Compartilho a tela e abro um documento colaborativo. Envio links e anexos. Depois da reunião, baixo o documento do armazenamento em nuvem. Verifico as atualizações.'
        },
        {
            id: 'recent-experience',
            level: 'A2',
            title: 'Contar una experiencia reciente',
            situation: 'Cuenta algo que hiciste ayer. Ordena los acontecimientos desde el principio hasta el final y añade algunos detalles. Intenta escribir cinco a siete frases.',
            vocabulary: ['ontem', 'primeiro', 'depois', 'em seguida', 'por fim', 'comprar'],
            checklist: ['Dije cuándo ocurrió.', 'Expliqué qué hice primero.', 'Ordené al menos dos acontecimientos.', 'Añadí un detalle sobre una persona o un lugar.', 'Terminé contando cómo acabó la experiencia.'],
            example: 'Ontem fui ao mercado. Primeiro, comprei frutas. Depois, encontrei um amigo. Em seguida, tomamos café. Por fim, voltei para casa de ônibus.'
        },
        {
            id: 'compare-decisions',
            level: 'A2',
            title: 'Comparar opciones y tomar una decisión',
            situation: 'Compara dos opciones. Explica sus ventajas, riesgos o consecuencias y termina con una conclusión clara. Intenta escribir cinco a siete frases.',
            vocabulary: ['alternativa', 'considerar', 'avaliar', 'risco', 'benefício', 'desvantagem', 'consequência', 'conclusão', 'escolher', 'objetivo', 'explicar', 'próximo passo'],
            checklist: ['Presenté dos alternativas.', 'Mencioné una ventaja y una desventaja.', 'Expliqué al menos un riesgo o consecuencia.', 'Justifiqué mi elección.', 'Terminé con una conclusión y el siguiente paso.'],
            example: 'Considero duas alternativas. Avalio os riscos e os benefícios. Também analiso as desvantagens e as consequências. Na minha opinião, a primeira alternativa está de acordo com os objetivos. Escolho a primeira alternativa e explico os próximos passos.'
        },
    ];
    tasks.forEach(task => {
        Object.freeze(task.checklist);
        if (task.vocabulary) Object.freeze(task.vocabulary);
        Object.freeze(task);
    });
    Object.freeze(tasks);
    root.WritingPracticeTasks = tasks;
})(typeof window !== 'undefined' ? window : globalThis);
