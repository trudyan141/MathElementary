// Real Phaser TouchManager boot/listeners; no browser or ENV access.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('../apps/game/node_modules/typescript');
const GetValue = require('../apps/game/node_modules/phaser/src/utils/object/GetValue');
const TouchManager = require('../apps/game/node_modules/phaser/src/input/touch/TouchManager');
const source = fs.readFileSync('apps/game/src/main.ts', 'utf8');
const ast = ts.createSourceFile('main.ts', source, ts.ScriptTarget.Latest, true);
let config;
function visit(node) {
 if (ts.isVariableDeclaration(node) && node.name.getText(ast) === 'gameConfig') config=node.initializer;
 ts.forEachChild(node, visit);
}
visit(ast);
const property=config.properties.find(p=>p.name?.getText(ast)==='input');
assert(property, 'Input must be configured independently of boot device detection');
const input=vm.runInNewContext('('+property.initializer.getText(ast)+')');
assert.equal(input.mouse,true);
const bootTouch=false; // Desktop page loads before DevTools switches to mobile.
const listeners=new Map(),calls=[];
const canvas={addEventListener(name,fn,options){listeners.set(name,{fn,options});}};
global.window={};
try {
 const manager={enabled:true,canvas,events:{once(){}},game:{canvas,config:{autoFocus:false,inputWindowEvents:false}},
  config:{inputTouch:GetValue({input},'input.touch',bootTouch),inputTouchCapture:GetValue({input},'input.touch.capture',true)},
  onTouchStart:e=>calls.push(e.type),onTouchMove:e=>calls.push(e.type),onTouchEnd:e=>calls.push(e.type),onTouchCancel:e=>calls.push(e.type)};
 const touch=new TouchManager(manager);touch.boot();
 assert(touch.enabled);
 // Native touch appears only after boot, as when switching the device toolbar.
 for(const type of ['touchstart','touchmove','touchend','touchcancel']){
  const listener=listeners.get(type);assert(listener, type+' listener installed at desktop boot');
  assert.equal(listener.options.passive,false);
  const event={type,target:canvas,defaultPrevented:false,cancelable:true,preventDefault(){this.defaultPrevented=true;}};
  listener.fn(event);assert(event.defaultPrevented,'Canvas owns '+type);
 }
 assert.deepEqual(calls,['touchstart','touchmove','touchend','touchcancel']);
 const html=fs.readFileSync('apps/game/index.html','utf8');
 assert(/canvas\s*\{[^}]*touch-action:\s*none/.test(html),'Canvas must reserve pan gestures for Phaser');
 console.log('PASS: desktop boot registers real Phaser touch listeners; late touch start/move/end/cancel forward and capture; mouse stays enabled. Browser QA pending.');
} finally {delete global.window;}
