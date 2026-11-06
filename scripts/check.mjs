import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import vm from 'node:vm';
import path from 'node:path';
const root = path.resolve('dist');
const routes = ['/', '/proyek/rajago', '/proyek/erp-mining', '/proyek/siraja-edms', '/proyek/simkop', '/proyek/timesheet', '/proyek/gatepass', '/proyek/ojs-manufacturing'];
for (const route of routes) {
  const html = await readFile(path.join(root, route, 'index.html'), 'utf8');
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `${route}: one h1`);
  assert.match(html, /<html lang="id">/);
  assert.match(html, /<meta name="description"/);
  for (const match of html.matchAll(/(?:href|src)="(\/[^\"]*)"/g)) {
    const [url, hash] = match[1].split('#');
    let file = path.join(root, url);
    if (!path.extname(file)) file = path.join(file, 'index.html');
    assert.ok((await stat(file)).isFile(), `${route}: ${url} exists`);
    if (hash) assert.ok((await readFile(file, 'utf8')).includes(`id="${hash}"`), `${url}#${hash} exists`);
  }
}
const rajago = await readFile(path.join(root, 'proyek/rajago/index.html'), 'utf8');
assert.match(rajago, /class="telemetry-controls" hidden/);
assert.equal((rajago.match(/<tr data-point=/g) || []).length, 5);
const rows = [...rajago.matchAll(/<tr data-point="([^"]+)" data-note="([^"]+)"><td>([^<]+)<\/td><td>([^<]+)<\/td><td>([^<]+)<\/td>/g)].map(m=>({dataset:{point:m[1],note:m[2]},cells:[m[3],m[4],m[5]].map(textContent=>({textContent}))}));
const nodes = new Map();
function node() { return { value:'0', hidden:true, textContent:'', innerHTML:'', attrs:{}, events:{}, setAttribute(k,v){this.attrs[k]=v}, addEventListener(k,v){this.events[k]=v} }; }
const get = selector => { if (!nodes.has(selector)) nodes.set(selector,node()); return nodes.get(selector); };
const canvas = {querySelector:get, querySelectorAll:()=>rows};
const documentEvents = {}; const windowEvents = {}; let tick=null;
const context = {
  document:{querySelector:()=>canvas,hidden:false,addEventListener:(k,v)=>documentEvents[k]=v},
  window:{addEventListener:(k,v)=>windowEvents[k]=v},
  setInterval(fn,ms){assert.equal(ms,1300);tick=fn;return 1},clearInterval(){tick=null}
};
vm.runInNewContext(await readFile('src/app.js','utf8'),context);
const click = selector => get(selector).events.click();
const seek = value => {get('[data-seek]').value=String(value); get('[data-seek]').events.input();};
const readout = (time,speed,point) => {assert.equal(get('[data-time]').textContent,time);assert.equal(get('[data-speed]').textContent,speed);assert.equal(get('[data-marker]').attrs.transform,`translate(${point})`)};
readout('08.00','0 km/j','46 164');
assert.equal(get('.telemetry-controls').hidden,false);
click('[data-play]'); tick(); readout('08.01','12 km/j','190 115');
click('[data-play]'); assert.equal(tick,null);
click('[data-play]'); seek(3); assert.equal(tick,null); readout('08.03','18 km/j','487 67');
assert.equal(get('[data-trail]').attrs.points.split(' ').length,4);
assert.equal(get('[data-volts]').textContent,'4,10 V');
click('[data-play]'); tick(); readout('08.04','0 km/j','650 42'); assert.equal(tick,null);
click('[data-play]'); readout('08.00','0 km/j','46 164');
click('[data-reset]'); assert.equal(tick,null);readout('08.00','0 km/j','46 164');
click('[data-play]');context.document.hidden=true;documentEvents.visibilitychange();assert.equal(tick,null);
seek(4);click('[data-reset]');readout('08.00','0 km/j','46 164');
console.log('PASS: 8 routes, internal links/assets, no-JS fallback, playback/seek/pause/end/replay/reset/visibility.');
