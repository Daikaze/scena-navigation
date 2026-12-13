const ID = 'averis-horizontal-scenes';
const MONK = 'monks-scene-navigation';
let frame = 0;
let resizeObserver;
let observedNav;
let observedSidebar;

// Layout only. No documents, flags, permissions, or Monk methods are modified.
export function availableSpace({left, top, screenWidth, screenHeight, sidebarLeft, sidebarVisible}) {
  const right = sidebarVisible && sidebarLeft > left ? Math.min(screenWidth, sidebarLeft) : screenWidth;
  return {width: Math.max(100, Math.floor(right - left - 12)), height: Math.max(100, Math.floor(screenHeight - top - 24))};
}
function refresh() {
  const enabled = game.modules.get(MONK)?.active && game.settings.get(ID, 'enabled');
  document.body.classList.toggle('averis-horizontal-scenes', Boolean(enabled));
  document.body.classList.toggle('averis-horizontal-scenes-inner', Boolean(enabled && game.settings.get(ID, 'horizontalContents')));
  document.body.style.setProperty('--averis-scene-width', `${game.settings.get(ID, 'folderWidth')}px`);
  if (!enabled) return;
  const nav = document.querySelector('#scene-navigation.monks-navigation');
  const container = nav?.querySelector('.inactive-container.folders');
  if (!container) return;
  const bounds = container.getBoundingClientRect();
  const sidebar = document.querySelector('#sidebar');
  const side = sidebar?.getBoundingClientRect();
  const space = availableSpace({left: bounds.left, top: bounds.top, screenWidth: window.innerWidth, screenHeight: window.innerHeight,
    sidebarLeft: side?.left ?? window.innerWidth, sidebarVisible: !!side && side.width > 100 && side.height > 100 && getComputedStyle(sidebar).visibility !== 'hidden'});
  container.style.setProperty('--averis-navigation-width', `${space.width}px`);
  container.style.setProperty('--averis-navigation-height', `${space.height}px`);
  if (typeof ResizeObserver !== 'undefined' && (observedNav !== nav || observedSidebar !== sidebar)) {
    resizeObserver?.disconnect();
    resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(nav);
    if (sidebar) resizeObserver.observe(sidebar);
    observedNav = nav;
    observedSidebar = sidebar;
  }
}
function schedule() {
  if (frame) return;
  frame = requestAnimationFrame(() => { frame = 0; refresh(); });
}
if (globalThis.Hooks) {
  Hooks.once('init', () => {
    game.settings.register(ID, 'enabled', {name: 'Horizontal Scene Folders', hint: 'Arrange Monk’s navigation folders and loose scenes side by side. Disable to restore the original layout.', scope: 'client', config: true, type: Boolean, default: true, onChange: schedule});
    game.settings.register(ID, 'folderWidth', {name: 'Scene / Folder Width', hint: 'Width in pixels for each folder or scene button.', scope: 'client', config: true, type: Number, range: {min: 110, max: 250, step: 5}, default: 175, onChange: schedule});
    game.settings.register(ID, 'horizontalContents', {name: 'Horizontal Scenes Inside Folders', hint: 'Arrange the contents of open folders side by side as well. Off keeps the contents in a compact vertical list.', scope: 'client', config: true, type: Boolean, default: true, onChange: schedule});
  });
  Hooks.once('ready', () => {
    schedule();
    window.addEventListener('resize', schedule, {passive: true});
  });
  for (const hook of ['renderMonksNavigation','renderSceneNavigation','collapseSceneNavigation','renderSidebar','collapseSidebar','canvasReady']) Hooks.on(hook, schedule);
  Hooks.on('renderApplicationV2', app => {
    if (app.element?.id === 'scene-navigation' || app.element?.id === 'sidebar') schedule();
  });
}
