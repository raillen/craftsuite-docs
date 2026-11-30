const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {runInNewContext} = require('node:vm');
const source=readFileSync('site/theme.js','utf8');
function mount(initial, deny=false) {
  let stored=initial, ready, click;
  const root={dataset:{theme:'light'}};
  const button={hidden:true,attrs:{},setAttribute(k,v){this.attrs[k]=v},
    addEventListener(type,fn){if(type==='click')click=fn}};
  const document={documentElement:root,getElementById:()=>button,
    addEventListener(type,fn){if(type==='DOMContentLoaded')ready=fn}};
  const localStorage={getItem(){if(deny)throw Error('denied');return stored},
    setItem(k,v){if(deny)throw Error('denied');stored=v}};
  runInNewContext(source,{document,localStorage});
  ready();
  return {root,button,click,stored:()=>stored};
}
test('first visit and invalid storage are light',()=>{
  for(const value of [null,'invalid','light']){
    const x=mount(value);assert.equal(x.root.dataset.theme,'light');
    assert.equal(x.button.hidden,false);assert.equal(x.button.attrs['aria-pressed'],'false');
  }
});
test('explicit dark selection persists across page loads',()=>{
  const x=mount(null);x.click();assert.equal(x.root.dataset.theme,'dark');
  assert.equal(x.stored(),'dark');assert.equal(x.button.attrs['aria-pressed'],'true');
  const y=mount(x.stored());assert.equal(y.root.dataset.theme,'dark');
  y.click();assert.equal(y.stored(),'light');assert.equal(y.root.dataset.theme,'light');
});
test('blocked storage keeps light default and permits session toggle',()=>{
  const x=mount('dark',true);assert.equal(x.root.dataset.theme,'light');
  x.click();assert.equal(x.root.dataset.theme,'dark');
});
