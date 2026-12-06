/**
 * Permanent Endfield boss leaderboard. A run's official result is the in-game
 * MM:SS timer; there is no hidden hundredths-of-seconds tiebreaker.
 * Verified results and demonstrations are stored separately.
 */
export const TIME_PATTERN=/^\d{2,}:[0-5]\d$/;
export function parseIngameTime(value){
  if(typeof value!=="string"||!TIME_PATTERN.test(value))return null;
  const [minutes,seconds]=value.split(":").map(Number);
  const total=minutes*60+seconds;
  return Number.isSafeInteger(total)?total:null;
}
export function rankVerifiedRuns(runs,{boss,version="all-time",limit=10}={}){
  const bestByPlayer=new Map();
  for(const run of runs){
    if(run?.status!=="verified"||run.boss!==boss)continue;
    if(version!=="all-time"&&run.version!==version)continue;
    const seconds=parseIngameTime(run.time);
    if(seconds===null||typeof run.playerId!=="string"||!run.playerId.trim())continue;
    const key=run.playerId.trim().toLowerCase();
    const previous=bestByPlayer.get(key);
    if(!previous||seconds<previous.seconds||
       (seconds===previous.seconds&&String(run.id).localeCompare(String(previous.run.id))<0)){
      bestByPlayer.set(key,{run,seconds});
    }
  }
  const sorted=[...bestByPlayer.values()].sort((a,b)=>a.seconds-b.seconds||
    String(a.run.playerId).localeCompare(String(b.run.playerId))||
    String(a.run.id).localeCompare(String(b.run.id)));
  let previousTime=null;
  let rank=0;
  const result=[];
  for(let i=0;i<sorted.length;i++){
    if(sorted[i].seconds!==previousTime){rank=i+1;previousTime=sorted[i].seconds;}
    if(rank>limit)break; // Include all ties at the last featured place.
    result.push({...sorted[i].run,rank});
  }
  return result;
}

/**
 * Reusable score-first Contingency Contract ranking, separate from boss speedruns.
 * Scores descend; the official MM:SS timer breaks score ties. Only the best
 * verified submission per player counts. Equal score AND time share a rank.
 */
export function rankContingencyContractRuns(runs,{eventId,version,limit=10}={}){
  const bestByPlayer=new Map();
  for(const run of runs){
    if(run?.status!=="verified"||run.eventId!==eventId||(version&&run.version!==version))continue;
    const seconds=parseIngameTime(run.time);
    if(!Number.isSafeInteger(run.points)||run.points<0||seconds===null||
       typeof run.playerId!=="string"||!run.playerId.trim())continue;
    const key=run.playerId.trim().toLowerCase();
    const previous=bestByPlayer.get(key);
    if(!previous||run.points>previous.run.points||
       (run.points===previous.run.points&&seconds<previous.seconds)||
       (run.points===previous.run.points&&seconds===previous.seconds&&
        String(run.id).localeCompare(String(previous.run.id))<0)){
      bestByPlayer.set(key,{run,seconds});
    }
  }
  const sorted=[...bestByPlayer.values()].sort((a,b)=>
    b.run.points-a.run.points||a.seconds-b.seconds||
    String(a.run.playerId).localeCompare(String(b.run.playerId))||
    String(a.run.id).localeCompare(String(b.run.id)));
  const result=[];
  let rank=0,lastScore=null,lastSeconds=null;
  for(let i=0;i<sorted.length;i++){
    const row=sorted[i];
    if(row.run.points!==lastScore||row.seconds!==lastSeconds){
      rank=i+1;lastScore=row.run.points;lastSeconds=row.seconds;
    }
    if(rank>limit)break;
    result.push({...row.run,rank});
  }
  return result;
}

export function displayLeaderboardRows(data,boss,version="all-time"){
  const verified=rankVerifiedRuns(data.verifiedRuns||[],{boss,version});
  if(verified.length)return verified;
  // Explicitly non-competitive owner demo for the default Rhodagn view only.
  const examples=(data.demoRuns||[]).filter(run=>
    run.status==="demo" && run.boss==="si" && run.boss===boss &&
    (version==="all-time"||run.version===version));
  return examples.map((run,i)=>({...run,rank:i+1}));
}
export function flagForCountry(code){
  if(typeof code!=="string"||!code)return "🌐";
  const alpha2=code.toUpperCase()==="DEU"?"DE":code.toUpperCase();
  if(!/^[A-Z]{2}$/.test(alpha2))return "🌐";
  return [...alpha2].map(letter=>String.fromCodePoint(0x1f1e6+letter.charCodeAt(0)-65)).join("");
}

/**
 * CC week 1 is a permanent snapshot; week 2 inherits its entries and replaces a
 * player's displayed result only with their strongest eligible week-2 run.
 * A shared playerId prevents duplicate rows; existing score/time tie rules remain.
 */
export function rankContingencyContractWeek(runs,{eventId,version,week=1,limit=10}={}){
  if(week!==1&&week!==2)throw new RangeError("CC week must be 1 or 2");
  return rankContingencyContractRuns(
    runs.filter(run=>run.ccWeek===1||(week===2&&run.ccWeek===2)),
    {eventId,version,limit}
  );
}

/** Boss challenges are scoped by event, boss, phase and version. Never inherit ordinary runs. */
export function rankChallengeBossRuns(runs,{eventId,boss,version,phase,limit=10}){
  return rankVerifiedRuns(runs.filter(run=>run.eventId===eventId&&run.challengePhase===phase&&run.eligibleForCommunity===false),{boss,version,limit});
}
