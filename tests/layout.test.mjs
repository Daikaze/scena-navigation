import {test} from 'node:test';
import assert from 'node:assert/strict';
import {availableSpace,relativePosition} from '../scripts/main.mjs';
import {readFileSync} from 'node:fs';
test('fits between navigation and visible sidebar',()=>assert.deepEqual(availableSpace({left:80,top:120,screenWidth:1920,screenHeight:1080,sidebarLeft:1600,sidebarVisible:true}),{width:1508,height:936}));
test('collapsed sidebar leaves screen width',()=>assert.equal(availableSpace({left:80,top:120,screenWidth:1920,screenHeight:1080,sidebarLeft:1600,sidebarVisible:false}).width,1828));
test('child and grandchild rows align to the same viewport left',()=>{assert.deepEqual(relativePosition(70,66,{left:68,top:34}),{left:2,top:32});assert.deepEqual(relativePosition(70,96,{left:70,top:66}),{left:0,top:30});});
test('all expanded folder buttons have fixed compact dimensions; nested menus are out of flow',()=>{const css=readFileSync(new URL('../styles/horizontal.css',import.meta.url),'utf8');assert.match(css,/height:var\(--avhs-button-height\) !important/);assert.match(css,/li\.folder > menu\s*\{\s*position:absolute !important/);assert.match(css,/li\.folder:not\(\.expanded\) > menu\{display:none !important/);assert.match(css,/flex-flow:row wrap !important/);assert.doesNotMatch(css,/display:\s*contents/);});
