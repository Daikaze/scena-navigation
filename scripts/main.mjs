const ID='averis-horizontal-scenes',MONK='monks-scene-navigation';
let frame=0,resizeObserver,mutationObserver,observedNav,observedSidebar;
export function availableSpace({left,top,screenWidth,screenHeight,sidebarLeft,sidebarVisible}){
 const right=sidebarVisible&&sidebarLeft>left?Math.min(screenWidth,sidebarLeft):screenWidth;
 return {width:Math.max(100,Math.floor(right-left-12)),height:Math.max(100,Math.floor(screenHeight-top-24))};
}
// Convert viewport coordinates to the nested menu's real containing block.
export function relativePosition(x,y,parent,scrollLeft=0,scrollTop=0,clientLeft=0,clientTop=0){
 return {left:x-parent.left+scrollLeft-clientLeft,top:y-parent.top+scrollTop-clientTop};
}
function visible(el){return !!el?.getClientRects().length&&getComputedStyle(el).display!=='none';}
function openMenus(menu){
 const result=[];
 for(const folder of menu.querySelectorAll(':scope > li.folder.expanded')){
   const child=folder.querySelector(':scope > menu');
   if(child&&visible(child)){result.push(child,...openMenus(child));}
 }
 return result;
}
function stopObservers(){
 resizeObserver?.disconnect();mutationObserver?.disconnect();observedNav=null;observedSidebar=null;
}
function observe(nav,sidebar){
 if(nav===observedNav&&sidebar===observedSidebar)return;
 stopObservers();
 observedNav=nav;observedSidebar=sidebar;
 if(typeof ResizeObserver!=='undefined'){
  resizeObserver=new ResizeObserver(schedule);resizeObserver.observe(nav);
  if(sidebar)resizeObserver.observe(sidebar);
 }
 // Monk's toggleFolder changes .expanded directly, without rendering the navigation.
 mutationObserver=new MutationObserver(records=>{
  if(records.some(r=>r.type==='childList'||r.target===nav||r.target.matches?.('li.folder')))schedule();
 });
 mutationObserver.observe(nav,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
}
function layoutMenus(nav,root,space){
 const box=nav.getBoundingClientRect();
 const left=box.left+2;
 const topRow=[...nav.children].filter(el=>visible(el)&&!el.matches('#scene-navigation-previous,#scene-navigation-expand'));
 let bottom=Math.max(box.top+26,...topRow.map(el=>el.getBoundingClientRect().bottom));
 const menus=openMenus(root);
 for(const menu of root.querySelectorAll('li.folder > menu')){
  if(!menus.includes(menu))menu.classList.remove('avhs-placed');
 }
 for(const menu of menus){
  const y=bottom+4;
  const parent=menu.offsetParent??nav;
  const pos=relativePosition(left,y,parent.getBoundingClientRect(),parent.scrollLeft,parent.scrollTop,parent.clientLeft,parent.clientTop);
  menu.style.setProperty('--avhs-left',pos.left+'px');
  menu.style.setProperty('--avhs-top',pos.top+'px');
  menu.style.setProperty('--avhs-row-width',Math.max(90,space.width-4)+'px');
  menu.style.setProperty('--avhs-row-height',Math.max(26,window.innerHeight-y-12)+'px');
  menu.classList.add('avhs-placed');
  bottom=menu.getBoundingClientRect().bottom;
 }
}
function refresh(){
 const enabled=!!game.modules.get(MONK)?.active&&game.settings.get(ID,'enabled');
 const nav=document.querySelector('#scene-navigation.monks-navigation');
 const root=nav?.querySelector('.inactive-container.folders > #scene-navigation-inactive');
 document.body.classList.toggle('averis-horizontal-scenes',Boolean(enabled&&root));
 document.body.classList.toggle('averis-horizontal-scenes-inner',Boolean(enabled&&root&&game.settings.get(ID,'horizontalContents')));
 if(!enabled||!root){stopObservers();return;}
 // Do not change the positioning mode of an already positioned Foundry navigation.
 if(getComputedStyle(nav).position==='static')nav.classList.add('avhs-anchor');
 const sidebar=document.querySelector('#sidebar'),side=sidebar?.getBoundingClientRect(),box=nav.getBoundingClientRect();
 const space=availableSpace({left:box.left,top:box.top,screenWidth:window.innerWidth,screenHeight:window.innerHeight,sidebarLeft:side?.left??window.innerWidth,sidebarVisible:!!side&&side.width>100&&side.height>100&&getComputedStyle(sidebar).visibility!=='hidden'});
 nav.style.setProperty('--averis-navigation-width',space.width+'px');
 nav.style.setProperty('--averis-scene-width',game.settings.get(ID,'folderWidth')+'px');
 observe(nav,sidebar);
 if(visible(root))layoutMenus(nav,root,space);
}
function schedule(){if(frame)return;frame=requestAnimationFrame(()=>{frame=0;refresh();});}
if(globalThis.Hooks){
 Hooks.once('init',()=>{
  game.settings.register(ID,'enabled',{name:'Horizontal Scene Folders',hint:'Show compact horizontal folder tabs. Open folders have separate rows underneath.',scope:'client',config:true,type:Boolean,default:true,onChange:schedule});
  game.settings.register(ID,'folderWidth',{name:'Scene / Folder Width',hint:'Width of each compact folder and map button.',scope:'client',config:true,type:Number,range:{min:90,max:250,step:5},default:125,onChange:schedule});
  game.settings.register(ID,'horizontalContents',{name:'Horizontal Scenes Inside Folders',hint:'Show folder contents on a separate horizontal row. Off uses a separate vertical list.',scope:'client',config:true,type:Boolean,default:true,onChange:schedule});
 });
 Hooks.once('ready',()=>{schedule();window.addEventListener('resize',schedule,{passive:true});});
 for(const hook of ['renderMonksNavigation','renderSceneNavigation','collapseSceneNavigation','renderSidebar','collapseSidebar','canvasReady'])Hooks.on(hook,schedule);
 Hooks.on('renderApplicationV2',app=>{if(app.element?.id==='scene-navigation'||app.element?.id==='sidebar')schedule();});
}
