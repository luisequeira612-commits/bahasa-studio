type Stats={attempts?:number;correct?:number;incorrect?:number;sessions?:number};
type Label=Readonly<{id:string;text:string}>;
type Api=Readonly<{buildSkillLabels(data:Readonly<Record<string,unknown>>):Label[]}>;
type Root=typeof globalThis&{StudyDashboardModel?:Api};
(function(root:Root){'use strict';
const skills=[['recognition','studySkillRecognitionText'],['translation','studySkillTranslationText'],['listening','studySkillListeningText'],['sentenceBuilding','studySkillSentenceText'],['writing','studySkillWritingText']] as const;
function buildSkillLabels(data:Readonly<Record<string,unknown>>):Label[]{return skills.map(([key,id])=>{
const v=data[key],s:Stats=v&&typeof v==='object'?v as Stats:{};
const a=Number(s.attempts)||0,c=Number(s.correct)||0,i=Number(s.incorrect)||0,n=Number(s.sessions)||0;
const count=a?a+(a===1?' intento · ':' intentos · ')+c+' aciertos · '+i+' errores':'';
const base=a?(a<10?count+' · datos iniciales (mínimo 10)':count+' · '+Math.round(c/a*100)+'% acierto'):'Sin intentos';
return{id,text:key==='writing'&&n?base+' · '+n+' prácticas libres':base};});}
root.StudyDashboardModel=Object.freeze({buildSkillLabels});})(window as Root);
