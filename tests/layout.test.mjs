import {test} from 'node:test';
import assert from 'node:assert/strict';
import {availableSpace} from '../scripts/main.mjs';
import {readFileSync} from 'node:fs';
test('fits between navigation and visible sidebar',()=>assert.deepEqual(availableSpace({left:80,top:120,screenWidth:1920,screenHeight:1080,sidebarLeft:1600,sidebarVisible:true}),{width:1508,height:936}));
test('collapsed sidebar leaves screen width',()=>assert.equal(availableSpace({left:80,top:120,screenWidth:1920,screenHeight:1080,sidebarLeft:1600,sidebarVisible:false}).width,1828));
test('selectors preserve nesting and never force a closed folder open',()=>{const css=readFileSync(new URL('../styles/horizontal.css',import.meta.url),'utf8');assert.match(css,/flex-flow: row wrap/);assert.match(css,/li\.folder:not\(\.expanded\) > menu\s*\{\s*display: none/);assert.doesNotMatch(css,/display:\s*contents/);});
