import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium}=require(resolve('.validation/node_modules/playwright'));
const base=process.env.DOCS_BASE_URL||'http://127.0.0.1:8000';
const dir=resolve('dist/assets/materials/maps');mkdirSync(dir,{recursive:true});
const records=[],browser=await chromium.launch({headless:true,args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const context=await browser.newContext({viewport:{width:1200,height:900},colorScheme:'dark'});
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.goto(base+'/index.html');
 const group=page.locator('details[data-group="polycraft"]');
 if(await group.getAttribute('open')!==null)throw Error('inactive project initially expanded');
 await group.locator('summary').click();
 await group.getByRole('link',{name:'Casas, edifícios e interiores'}).click();
 if(!page.url().endsWith('/spec-buildings.html'))throw Error('project navigation');
 if(await page.locator('details[data-group="polycraft"]').getAttribute('open')===null)throw Error('active project not expanded');
 if(!(await page.locator('.breadcrumb').innerText()).includes('PolyCraft'))throw Error('breadcrumb');
 await page.goto(base+'/index.html');
 if(await page.locator('html').getAttribute('data-theme')!=='light')throw Error('light default');
 await page.locator('#theme-toggle').click();if(await page.locator('html').getAttribute('data-theme')!=='dark')throw Error('dark switch');
 await page.goto(base+'/shader-library.html');if(await page.locator('html').getAttribute('data-theme')!=='dark')throw Error('theme persistence');
 await page.locator('#theme-toggle').click();
 const nojs=await browser.newContext({javaScriptEnabled:false,colorScheme:'dark'});const p=await nojs.newPage();await p.goto(base+'/index.html');if(await p.locator('html').getAttribute('data-theme')!=='light'||!(await p.locator('article h1').isVisible()))throw Error('static HTML');await p.locator('details[data-group="charscraft"] summary').click();await p.locator('details[data-group="charscraft"]').getByRole('link',{name:'Mechas, guias e hair cards'}).click();if(!p.url().endsWith('/hair-lab.html'))throw Error('navigation without JS');await nojs.close();
 await page.goto(base+'/assets/materials/preview.html');
 await page.waitForFunction(()=>document.querySelector('#status')?.dataset.ready==='true',{},{timeout:30000});
 const presets=JSON.parse(readFileSync(resolve('research/assets/materials/presets.json'),'utf8'));
 const pixel=()=>page.evaluate(()=>{const c=document.querySelector('#preview'),gl=c.getContext('webgl2'),p=new Uint8Array(4);gl.readPixels(256,256,1,1,gl.RGBA,gl.UNSIGNED_BYTE,p);return {rgba:Array.from(p),error:gl.getError()};});
 for(const p of presets){
   await page.locator('#material').selectOption(p.id);
   await page.locator('#channel').selectOption('0');
   if(await page.locator('#status').getAttribute('data-ready')!=='true')throw Error(p.id+' shader failed');
   const result=await pixel();if(result.error||result.rgba[3]!==255)throw Error(p.id+' invalid pixel');
   const name=p.id.toLowerCase()+'.png';await page.locator('#preview').screenshot({path:resolve(dir,name)});
   records.push({id:p.id,label:p.label,image:name,rgba:result.rgba});
 }
 await page.locator('#material').selectOption('MAT-WOOD-OAK');
 const channels=[];for(let i=0;i<6;i++){await page.locator('#channel').selectOption(String(i));const r=await pixel();if(r.error||r.rgba[3]!==255)throw Error('channel '+i);channels.push({channel:i,rgba:r.rgba});}
 if(errors.length)throw Error(errors.join('; '));
 const report={status:'passed',scope:'headless Chromium software WebGL2, not product renders',browser:browser.version(),records,channels};
 writeFileSync(resolve(dir,'report.json'),JSON.stringify(report,null,2)+'\n');
 const html='<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mapas de materiais</title><link rel="stylesheet" href="../../../style.css"><main><a href="../../../shader-library.html">Biblioteca de shaders</a><h1>Mapas base color calculados</h1><p>32 capturas do laboratório GLSL em Chromium com software WebGL2, seed 42. Não são renders PBR nem imagens dos produtos.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px">'+records.map(r=>'<figure style="margin:0"><img style="width:100%;height:auto" src="'+r.image+'" alt="Mapa base color '+r.label+'"><figcaption>'+r.label+' · '+r.id+'</figcaption></figure>').join('')+'</div><p><a href="report.json">Relatório</a></p></main></html>';
 writeFileSync(resolve(dir,'index.html'),html);
 console.log(JSON.stringify({status:report.status,browser:report.browser,materials:records.length,channels:channels.length,theme:'passed'}));
}finally{await browser.close();}
