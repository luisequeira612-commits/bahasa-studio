(function(root){
'use strict';
root.GUARDI_CURRICULUM_MANIFESTS=root.GUARDI_CURRICULUM_MANIFESTS||{};
root.GUARDI_CURRICULUM_MANIFESTS.de=root.GUARDI_CURRICULUM_MANIFESTS.de||{};
const blocks=Object.freeze([
 {id:'01-03',path:'./languages/de/curriculum/b2/units-01-03.js',units:Object.freeze([1,2,3])},
 {id:'04-06',path:'./languages/de/curriculum/b2/units-04-06.js',units:Object.freeze([4,5,6])},
 {id:'07-09',path:'./languages/de/curriculum/b2/units-07-09.js',units:Object.freeze([7,8,9])},
 {id:'10-12',path:'./languages/de/curriculum/b2/units-10-12.js',units:Object.freeze([10,11,12])},
 {id:'13-15',path:'./languages/de/curriculum/b2/units-13-15.js',units:Object.freeze([13,14,15])},
 {id:'16-18',path:'./languages/de/curriculum/b2/units-16-18.js',units:Object.freeze([16,17,18])},
 {id:'19-21',path:'./languages/de/curriculum/b2/units-19-21.js',units:Object.freeze([19,20,21])},
 {id:'22-24',path:'./languages/de/curriculum/b2/units-22-24.js',units:Object.freeze([22,23,24])},
 {id:'25-27',path:'./languages/de/curriculum/b2/units-25-27.js',units:Object.freeze([25,26,27])},
 {id:'28-30',path:'./languages/de/curriculum/b2/units-28-30.js',units:Object.freeze([28,29,30])},
 {id:'31-33',path:'./languages/de/curriculum/b2/units-31-33.js',units:Object.freeze([31,32,33])},
 {id:'34-36',path:'./languages/de/curriculum/b2/units-34-36.js',units:Object.freeze([34,35,36])},
 {id:'37-39',path:'./languages/de/curriculum/b2/units-37-39.js',units:Object.freeze([37,38,39])},
 {id:'40-42',path:'./languages/de/curriculum/b2/units-40-42.js',units:Object.freeze([40,41,42])},
 {id:'43-45',path:'./languages/de/curriculum/b2/units-43-45.js',units:Object.freeze([43,44,45])},
 {id:'46-48',path:'./languages/de/curriculum/b2/units-46-48.js',units:Object.freeze([46,47,48])},
 {id:'49-50',path:'./languages/de/curriculum/b2/units-49-50.js',units:Object.freeze([49,50])}
]);
root.GUARDI_CURRICULUM_MANIFESTS.de.B2=Object.freeze({
 id:'B2',language:'de',title:'B2 — Borrador',totalUnits:50,
 publishedUnits:Object.freeze([1]),
 blocks,
 // Keep the committed audio inventory limited to the existing U1-U24 clips until new audio is generated.
 audioBlocks:Object.freeze(blocks.slice(0,8)),
 draft:true
});
})(typeof window!=='undefined'?window:globalThis);
