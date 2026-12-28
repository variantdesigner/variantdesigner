const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const Finance = require('./calculations');
class Node {
  constructor(tag='div') {this.tag=tag;this.children=[];this.listeners={};this.style={};this.dataset={};this.attributes={};this.value='';this.textContent='';}
  append(...kids){this.children.push(...kids)}
  replaceChildren(...kids){this.children=[...kids]}
  setAttribute(k,v){this.attributes[k]=v}
  addEventListener(k,v){this.listeners[k]=v}
  querySelector(s){const match=s.match(/data-id="([^"]+)"/);return match?this.children.find(c=>c.dataset.id===match[1]):null;}
  focus(){} remove(){} select(){}
  trigger(k){if(this.listeners[k])this.listeners[k]({preventDefault(){}})}
}
const ids=Object.fromEntries(['nav-items','category','calculator-title','calculator-desc','assumption','fields','status','error','copy','print','reset','result-number','result-label','result-context','breakdown','bar','legend','metrics'].map(id=>[id,new Node()]));
const context={Finance,Intl,document:{getElementById:k=>ids[k],createElement:t=>new Node(t),body:new Node()},navigator:{},window:{print(){}},console};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'app.js'),'utf8'),context);
function find(root,id){if(root.id===id)return root;for(const child of root.children){const found=find(child,id);if(found)return found;}}
function fill(key,value){const input=find(ids.fields,'field-'+key);assert.ok(input);input.value=value;input.trigger('input');}
assert.equal(ids['calculator-title'].textContent,'SIP calculator');
for(const name of ['lump','emi','goal','inflation','reserve','sip']){ids['nav-items'].children.find(n=>n.dataset.id===name).trigger('click');assert.match(ids['result-number'].textContent,/₹/);assert.equal(ids.error.hidden,true);}
fill('payment','1000');fill('rate','0');fill('months','12');assert.match(ids['result-number'].textContent,/12,000/);
fill('payment','-5');assert.equal(ids['result-number'].textContent,'—');assert.equal(ids.error.hidden,false);assert.equal(ids.copy.disabled,true);
ids.reset.trigger('click');assert.equal(find(ids.fields,'field-payment').value,5000);assert.equal(ids.error.hidden,true);assert.equal(ids.copy.disabled,false);
console.log('UI smoke checks passed: all 6 calculators, input changes, invalid values, and reset.');
