(function(root){'use strict';
function open(app,id,trigger,d){
var found=d.findCourseUnit(id);if(!found)return;var level=found.level,unit=found.unit;
if(!d.isUnitUnlocked(level,unit)){d.showPathNotice(d.getUnlockMessage(level,unit));return;}
var progress=d.getUnitProgressState(level,unit);
var next=progress.lessons.find(function(lesson){return !d.getCompletedLessons().includes(d.lessonProgressKey(unit.id,lesson.index));});
var index=next?next.index:0;var label=progress.allLessonsComplete&&progress.requiresAssessment&&!progress.completed?'Hacer evaluación final':'Empezar lección '+(index+1);
var choices=progress.completed?'<div class="unit-sheet-review-choices"><p>Elige una lección para repasar</p><div class="unit-sheet-review-grid">'+progress.lessons.map(function(lesson){return '<button class="btn btn-outline unit-sheet-review-option" type="button" data-lesson-index="'+lesson.index+'"><span>Lección '+(lesson.index+1)+'</span><small>'+d.escapeHtml(lesson.title)+'</small></button>';}).join('')+'</div></div>':'';
var primary=progress.completed?'':'<button class="btn unit-sheet-primary" type="button" onclick="App.startUnitFromSheet(\\''+d.escapeHtml(unit.id)+'\\')">'+label+'</button>';
var content=d.document.getElementById('unitSheetContent');if(!content)return;
content.innerHTML='<p class="eyebrow">'+d.escapeHtml(level.title)+'</p>'+'<h2 id="unitSheetTitle">'+d.escapeHtml(unit.title)+'</h2>'+'<p class="unit-sheet-description">'+d.escapeHtml(unit.desc||'')+'</p>'+'<div class="unit-sheet-progress"><span>Lecciones</span><strong>'+progress.completedLessonCount+'/'+progress.lessons.length+'</strong></div>'+'<div class="progress-bar unit-sheet-lesson-track" role="progressbar" aria-label="Progreso de lecciones" aria-valuemin="0" aria-valuemax="'+progress.lessons.length+'" aria-valuenow="'+progress.completedLessonCount+'" style="height:8px;min-height:8px;border-radius:999px;overflow:hidden;background:#8b8b8b"><div class="progress-fill" style="height:100%;min-height:8px;border-radius:999px;background:#0067C6;width:'+(progress.lessons.length?progress.completedLessonCount/progress.lessons.length*100:0)+'%"></div></div>'+primary+choices+'<button class="btn btn-outline unit-sheet-grammar-toggle" type="button" onclick="App.toggleUnitGrammar()">Ver gramática</button><div id="unitSheetGrammar" class="unit-sheet-grammar" hidden>'+d.escapeHtml(unit.grammar||'No hay notas gramaticales para esta unidad.')+'</div>';
content.querySelectorAll('.unit-sheet-review-option').forEach(function(button){button.addEventListener('click',function(){d.startUnitLessonFromSheet(unit.id,Number(button.dataset.lessonIndex));});});
var sheet=d.document.getElementById('unitBottomSheet');if(sheet){sheet.style.backgroundColor='#ffffff';sheet.style.color='#1f2937';sheet.style.borderTop='1px solid #d1d5db';sheet.style.paddingBottom='calc(22px + env(safe-area-inset-bottom))';}
content.querySelectorAll('.eyebrow, .unit-sheet-description').forEach(function(element){element.style.color='#4b5563';});
var grammar=content.querySelector('.unit-sheet-grammar');if(grammar)grammar.style.color='#1f2937';
var overlay=d.document.getElementById('unitSheetOverlay');if(!overlay)return;
var focus=trigger&&trigger.isConnected?trigger:d.document.activeElement;app.unitSheetReturnFocus=focus&&focus!==d.document.body?focus:null;
overlay.classList.remove('is-closing');overlay.hidden=false;d.document.body.classList.add('unit-sheet-open');
var close=overlay.querySelector('.unit-sheet-close');if(close)close.focus();
}
function start(app,id,d){var found=d.findCourseUnit(id);if(!found||!d.isUnitUnlocked(found.level,found.unit))return;var progress=d.getUnitProgressState(found.level,found.unit);d.closeUnitSheet();if(progress.allLessonsComplete&&progress.requiresAssessment&&!progress.completed)d.startUnitAssessment(id);else{var next=progress.lessons.find(function(lesson){return !d.getCompletedLessons().includes(d.lessonProgressKey(id,lesson.index));});d.startUnitById(id,next?next.index:0);}}
function startLesson(app,id,index,d){var found=d.findCourseUnit(id);if(!found||!d.isUnitUnlocked(found.level,found.unit))return;var progress=d.getUnitProgressState(found.level,found.unit);if(!progress.completed||!Number.isInteger(index)||index<0||index>=progress.lessons.length)return;d.closeUnitSheet();d.startUnitById(id,index);}
root.UnitSheetOpenActions=Object.freeze({open:open,start:start,startLesson:startLesson});
})(window);
