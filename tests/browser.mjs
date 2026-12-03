import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
const base=process.env.BASE_URL||'http://127.0.0.1:4185';
const paths=['/','/projects/','/stack/','/thesis/','/about/','/contact/',...['clientflow','puretrack','velora','learnsphere','laundryflow','smart-city','stayease','taskflow'].map(id=>'/projects/'+id+'/'),'/nonexistent/'];
const browser=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']}:{});
const ctx=await browser.newContext({reducedMotion:'reduce'});const page=await ctx.newPage();page.setDefaultTimeout(6500);
const errors=[];page.on('pageerror',e=>errors.push(e.message));
const visit=async path=>{const response=await page.goto(base+path);assert.equal(response.status(),path==='/nonexistent/'?404:200,path);await page.locator('h1').waitFor();};
const button=name=>page.getByRole('button',{name,exact:true});
const heading=name=>page.getByRole('heading',{name,exact:true}).waitFor();
try{
 for(const width of [1440,820,390,320]){
  await page.setViewportSize({width,height:930});
  for(const path of paths){
   await visit(path);
   await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>{i.loading='eager';return i.src?i.decode().catch(()=>{}):null;}));});
   const layout=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,broken:[...document.images].filter(i=>i.complete&&i.src&&!i.naturalWidth).map(i=>i.src)}));
   assert.equal(layout.overflow,false,`Overflow ${width} ${path}`);assert.deepEqual(layout.broken,[],`Broken image ${width} ${path}`);
   assert.match(await page.title(),/Buchi-Dev/);
  }
 }
 const githubProjects={
  clientflow:'ClientFlow',puretrack:'PureTrack',velora:'Velora',learnsphere:'LearnSphere',
  laundryflow:'LaundryFlow','smart-city':'Jollibee',stayease:'StayEase',taskflow:'TaskFlow'
 };
 const demos={"smart-city": "https://jollibee-frontend-only.vercel.app/", "velora": "https://velora-frontend-only.vercel.app/", "laundryflow": "https://laundry-flow-frontend-only.vercel.app/", "learnsphere": "https://learn-sphere-frontend-only.vercel.app/", "clientflow": "https://client-flow-frontend-only.vercel.app/", "puretrack": "https://pure-track-frontend-only.vercel.app/#/login", "stayease": "https://stay-ease-frontend-only.vercel.app/"};
 await visit('/projects/');
 assert.equal(await page.locator('[data-project]').count(),8);
 assert.equal(await page.locator('[data-project] a.card-source:not(.card-demo)').count(),8);
 for(const [id,repo] of Object.entries(githubProjects)){
  const url='https://github.com/Tristan-coder/'+repo+'-Frontend-Only';
  assert.equal(await page.locator('[data-project="'+id+'"] a.card-source:not(.card-demo)').getAttribute('href'),url);
  const demoCard=page.locator('[data-project="'+id+'"] a.card-demo');
  if(demos[id])assert.equal(await demoCard.getAttribute('href'),demos[id]);
  else assert.equal(await demoCard.count(),0);
  await visit('/projects/'+id+'/');
  assert.equal(await page.getByRole('link',{name:'View on GitHub',exact:true}).getAttribute('href'),url);
  const demoPage=page.getByRole('link',{name:'Open live demo',exact:true});
  if(demos[id])assert.equal(await demoPage.getAttribute('href'),demos[id]);
  else assert.equal(await demoPage.count(),0);
  await visit('/projects/');
 }
 for(const id of ['resolvehub','empirefactory','craftdeploy','craftdeploy-studio']){
  assert.equal(await page.locator('[data-project="'+id+'"]').count(),0);
  assert.equal((await page.request.get(base+'/projects/'+id+'/')).status(),404);
 }
 await visit('/');
 await page.locator('#selected-work [data-project="taskflow"] a.card-source:not(.card-demo)').waitFor();
 await button('Open menu').click();
 await page.getByRole('dialog',{name:'Mobile navigation'}).getByRole('link',{name:'Projects',exact:true}).click();
 await heading('Explore the work.');
 await button('School').click();
 assert.match(page.url(),/category=School/);
 await page.locator('[data-project="smart-city"]').waitFor();
 assert.equal(await page.locator('[data-project]').count(),1);
 await page.reload();await page.waitForFunction(()=>document.querySelector('button[aria-pressed=true]')?.textContent==='School');
 assert.equal(await page.locator('[data-project]').count(),1);
 await button('Reset filters').click();
 await page.getByRole('searchbox',{name:'Search projects'}).fill('forecast');
 await page.locator('[data-project="clientflow"]').waitFor();
 assert.equal(await page.locator('[data-project]').count(),1);
 await page.getByRole('combobox',{name:'Technology'}).selectOption('Astro');
 await heading('No published matches.');
 await button('Clear filters').click();
 await button('Thesis').click();
 await page.getByRole('link',{name:'Open thesis log'}).click();
 await heading('Research in progress.');
 await page.getByText('Not published',{exact:true}).first().waitFor();
 await visit('/stack/');
 await button('MQTT').click();
 await page.getByText('No published case study uses MQTT yet.',{exact:true}).waitFor();
 await button('PostgreSQL').click();
 await page.getByText('1 case study uses PostgreSQL.',{exact:true}).waitFor();
 await page.getByRole('link',{name:'Open filtered archive'}).click();
 await page.locator('[data-project="taskflow"]').waitFor();
 await page.waitForFunction(()=>[...document.querySelectorAll('select')].some(e=>e.value==='PostgreSQL'));
 assert.equal(await page.locator('[data-project]').count(),1);
 await page.getByRole('link',{name:'Case study: TaskFlow'}).click();
 await heading('TaskFlow.');
 await heading('Engineering');
 await visit('/');
 assert.equal(await page.locator('.hero-art picture').evaluate(e=>getComputedStyle(e).animationName),'none');
 const trigger=page.getByRole('button',{name:/Open command palette/});
 await page.waitForFunction(()=>document.querySelector(".command-trigger")?.closest("astro-island:not([ssr])"));
 await trigger.focus();
 await page.keyboard.press('Control+k');
 const dialog=page.getByRole('dialog',{name:'Command palette'});
 await dialog.waitFor();
 const input=dialog.getByRole('searchbox',{name:'Search commands'});
 await input.fill('Velora');
 await page.keyboard.press('ArrowDown');
 assert.match(await page.evaluate(()=>document.activeElement?.textContent),/VELORA/);
 await page.keyboard.press('Enter');
 await heading('VELORA.');
 await trigger.click();
 await input.fill('quasar');
 await dialog.getByRole('button',{name:/Decode a hidden signal/}).click();
 await heading('Signal decoded.');
 await page.keyboard.press('Escape');
 await dialog.waitFor({state:'hidden'});
 await page.waitForFunction(()=>document.activeElement?.classList.contains('command-trigger'));
 await page.setViewportSize({width:1440,height:930});
 for(const path of ['/','/projects/','/stack/','/thesis/','/contact/','/projects/clientflow/','/projects/taskflow/']){
  await visit(path);
  const violations=(await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()).violations;
  assert.deepEqual(violations.map(v=>[v.id,v.nodes.map(n=>n.target)]),[],`axe ${path}`);
 }
 assert.deepEqual(errors,[]);
 if(process.env.SHOTS){
   await mkdir(process.env.SHOTS,{recursive:true});
   await visit('/');await page.evaluate(()=>document.fonts.ready);await page.locator('.hero-art img').evaluate(i=>i.decode());await page.screenshot({path:process.env.SHOTS+'/Buchi-Dev-Homepage.png'});
   await page.setViewportSize({width:390,height:950});await visit('/projects/');await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:process.env.SHOTS+'/Buchi-Dev-Mobile.png'});
 }
 console.log('Passed: 60 route/viewport checks, 8 repository links in the archive and case studies, archive filters/deep links, tech explorer, mobile nav, keyboard palette, reduced motion, axe on 7 pages; no page errors.');
}finally{await browser.close();}
