// Paste only the public links you want displayed. Empty values are hidden.
export const profile={
  name:'Tristan',
  brand:'Buchi-Dev',
  email:'',
  github:'https://github.com/Tristan-coder',
  linkedin:'',
  resume:'',
  availability:'Portfolio online locally'
} as const;

export const destinations=[
  {title:'Home',href:'/',description:'Mission control'},
  {title:'Projects',href:'/projects/',description:'Browse the project archive'},
  {title:'Thesis',href:'/thesis/',description:'Open the research log'},
  {title:'Tech Stack',href:'/stack/',description:'Explore the technology constellation'},
  {title:'About',href:'/about/',description:'Meet the developer'},
  {title:'Contact',href:'/contact/',description:'Contact and public profiles'},
] as const;

export const techGroups=[
  {name:'Frontend',items:['React','JavaScript','TypeScript','Astro']},
  {name:'Backend',items:['Express','PHP','Laravel','Java']},
  {name:'Databases',items:['MySQL','MongoDB','PostgreSQL']},
  {name:'Messaging / IoT',items:['MQTT']},
] as const;
export const technologies=techGroups.flatMap(g=>[...g.items]);
export const researchPath='/thesis/';
