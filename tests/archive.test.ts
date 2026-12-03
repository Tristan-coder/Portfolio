import assert from 'node:assert/strict';
import { test } from 'node:test';
import {filterArchive,searchCommands,techHref,type ProjectCard,type Command} from '../src/data/explore.ts';
const base={subtitle:'Test',summary:'Demonstration',image:'/demo.webp',alt:'Test',year:2026,status:'Frontend demo',role:'Frontend',mediaType:'Screenshot',featured:false};
const projects:ProjectCard[]=[
 {...base,id:'test',title:'Archive Test',category:'School',stack:['React','JavaScript'],rank:2},
 {...base,id:'help',title:'Help Board',category:'Personal',stack:['React','TypeScript','Java'],rank:1},
 {...base,id:'demo',title:'Client Sandbox',category:'Client demo',stack:['Astro'],rank:3}
];
const blank={category:'',tech:'',query:''};
test('returns archive order without mutating input',()=>{assert.deepEqual(filterArchive(projects,blank).map(x=>x.id),['help','test','demo']);assert.equal(projects[0].id,'test');});
test('category and technology intersect',()=>assert.deepEqual(filterArchive(projects,{...blank,category:'School',tech:'React'}).map(x=>x.id),['test']));
test('technology should not be a substring match',()=>assert.deepEqual(filterArchive(projects,{...blank,tech:'Java'}).map(x=>x.id),['help']));
test('search is case insensitive and accepts multiple tokens',()=>assert.deepEqual(filterArchive(projects,{...blank,query:'  HELP tyPeScript '}).map(x=>x.id),['help']));
test('empty matches do not invent projects',()=>assert.deepEqual(filterArchive(projects,{...blank,tech:'MQTT'}),[]));
test('technology URLs escape special characters',()=>assert.equal(techHref('Tailwind CSS'),'/projects/?tech=Tailwind%20CSS'));
test('command search looks at keywords and group',()=>{const commands:Command[]=[{title:'TaskFlow',description:'Project management',href:'/projects/taskflow/',group:'Projects',keywords:'Laravel PostgreSQL'},{title:'Thesis',description:'Research',href:'/thesis/',group:'Pages'}];assert.deepEqual(searchCommands(commands,'projects postgresql').map(x=>x.title),['TaskFlow']);});
