const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.resolve(__dirname,'..').replaceAll('\\','/');
for(const file of ['constants','level','entities','game'])vm.runInThisContext(fs.readFileSync(path.join(root,'js',file+'.js'),'utf8'),{filename:file+'.js'});
let checked=0;
for(const size of Object.values(MAP_SIZES)){
 setArenaSize(size.cols,size.rows);
 for(const template of TEMPLATE_NAMES)for(let round=0;round<30;round++){
  const built=buildLevel(template,.75,{symmetric:true});
  const reachable=(start,breakable)=>{const queue=[start],seen=new Set([tileKey(start.x,start.y)]);for(let q=0;q<queue.length;q++){const t=queue[q];for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const x=t.x+dx,y=t.y+dy,key=tileKey(x,y);if(x<0||y<0||x>=COLS||y>=ROWS||seen.has(key))continue;const cell=built.grid[y][x];if(cell===TILE_WALL||(!breakable&&cell!==TILE_EMPTY))continue;seen.add(key);queue.push({x,y});}}return seen;};
  for(const spawn of built.spawns){const open=reachable(spawn,false),after=reachable(spawn,true);for(const other of built.spawns){if(other===spawn)continue;if(open.has(tileKey(other.x,other.y)))throw Error('Players meet without breaking a brick');if(!after.has(tileKey(other.x,other.y)))throw Error('Permanent barrier separates players');}}
  const protectedStart=protectedTiles(built.spawns);
  for(const [i,spawn] of built.spawns.entries()){
   const p=new Player(PLAYER_CONFIGS[i],spawn);p.range=2;p.maxBombs=2;p.shield=0;
   const g=Object.assign(Object.create(Game.prototype),{grid:built.grid.map(r=>r.slice()),players:[p],enemies:[],bombs:[],explosions:[],powerups:[],breaking:[],exit:null,theme:'grass',mode:2,sfx:{placeBomb(){},explosion(){}},spawnParticles(){},addShake(){}});
   if(!g.tryPlaceBomb(p))throw Error('Cannot place initial bomb');
   const ix=spawn.x<COLS/2?1:-1,iy=spawn.y<ROWS/2?1:-1;
   p.moveFree(g,[ix===1?'right':'left'],TILE);p.moveFree(g,[iy===1?'down':'up'],TILE);
   if(p.tx!==spawn.x+ix||p.ty!==spawn.y+iy)throw Error(`Blocked escape ${size.cols}x${size.rows} corner${i}`);
   const bomb=g.bombs[0];g.explodeBomb(bomb);
   if(g.explosions.some(ex=>ex.cells.some(c=>g.overlapsTile(p,c.x,c.y))))throw Error('First bomb covers escape refuge');
   if(TILE*2/p.speed>=BOMB_FUSE/1000)throw Error('Escape takes too long');
   checked++;
  }
  const g=Object.assign(Object.create(Game.prototype),{grid:built.grid,enemies:[]});
  for(let n=0;n<4;n++){const enemy=g.spawnEnemy('balloom',built.spawns);if(enemy&&protectedStart.has(tileKey(enemy.tx,enemy.ty)))throw Error('Enemy in start chamber');}
 }
}
console.log(`PASS ${checked} first-bomb escapes: all four corners, three map sizes, five template choices, 30 random layouts each. No shield needed.`);
fs.writeFileSync(path.join(root,'tests/spawn-safety-result.json'),JSON.stringify({checked,passed:true},null,2));
