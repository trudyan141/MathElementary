const {spawnSync}=require('node:child_process');
const checks=['validate-seed','check-region-path','check-counting-loop','check-puzzle-loop','check-lesson-loop','check-learning-ledger','check-quest-loop','check-closet-loop','check-character-selection','check-profile-roster','check-profile-import','check-profile-sync','check-practice','check-journal-loop','check-family-settings','check-pause-controls','check-connection-status','check-visual-help','check-session-recovery','check-offline-cache'];
for(const name of checks){const run=spawnSync(process.execPath,['scripts/'+name+'.cjs'],{stdio:'inherit'});if(run.status!==0)process.exit(run.status||1);}
console.log('PASS: Phase 1 headless contracts. Founder visual QA and configured Google/Neon/TTS integration remain separate.');
