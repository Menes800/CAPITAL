const fs=require("node:fs");const E=Function(fs.readFileSync(require("node:path").join(__dirname,"..","engine.js"),"utf8")+"\nreturn engine()")();
function simulate(E,difficulty,strategy,seed0){
let seed=seed0,oldRandom=Math.random;Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed+.5)/4294967296};
let g=E.initial(difficulty),steps=0,stops=0,reports=0,gens=0,decisions=0,buys=0,firstM=null,snap={},last=-1,errors=[];
try{while(g.months<1800&&steps++<12000){
if(g.insolvent){stops++;E.settle(g);if(g.insolvent)throw Error("unresolved insolvency")}
if(g.reportDue){E.acknowledgeYear(g);reports++}
if(g.decisionDue){E.resolveDilemma(g,"decline");decisions++}
if(g.generationDue||g.age>=70){if(!E.inherit(g))gens++}
if(g.months!==last){last=g.months;let n=E.net(g)/g.cpi;if(!Number.isFinite(n))throw Error("nonfinite net");if(firstM===null&&n>=1e6)firstM=g.months;
if([120,360,600,1200].includes(g.months))snap[g.months]=Math.round(n);
if(g.jobResult?.pending)E.acceptJob(g,true);
if(g.months%12===0&&strategy!=="stress"){if(g.status==="jobb"&&g.cash>5*E.expenses(g))E.course(g);if(!g.jobApplication&&!g.jobResult?.pending){let j=E.jobs.map((_,i)=>({i,...E.jobOffer(g,i)})).filter(x=>!x.error&&(g.status!=="jobb"||x.salary>g.salary)).sort((a,b)=>b.salary-a.salary)[0];if(j)E.applyJob(g,j.i)}}
let exp=E.expenses(g),free=Math.max(0,g.cash-6*exp);
if(strategy==="bank"&&free>=100)E.bank(g,"deposit",Math.min(1e9,Math.floor(free)));
if(strategy==="index"&&free>100){let q=E.maxQty(free,g.quotes.GLB.p);if(q&&!E.trade(g,"GLB",q))buys++}
if(strategy==="property"&&g.months%12===0&&g.props.length<4&&free>250000*g.cpi){let q=E.financeQuote(g,"property","studio",50,25);if(!q.error&&free>=q.cash&&!E.purchase(g,"property","studio",50,25))buys++}
if(strategy==="business"&&g.months%12===0&&g.biz.length<4&&free>200000*g.cpi){if(!E.buyBiz(g,"service"))buys++}
if(strategy==="holding"){if(!g.holding&&free>150000*g.cpi){E.holdingAction(g);E.holdingConfigure(g,"Test","junior","balanced",30);g.holdco.rescueAuto=true}if(g.holding&&free>30000*g.cpi)E.holdingMove(g,"deposit",Math.floor(free));}
if(strategy==="property"||strategy==="business"){if(free>1e6*g.cpi)E.bank(g,"deposit",Math.floor(Math.min(1e9,free-500000*g.cpi)))}
if(strategy==="stress"){E.setLifestyle(g,"premium");if(g.status==="jobb")E.career(g,"quit");}
}if(g.months>=1800)break;E.advance(g,30);
}if(g.months!==1800)throw Error("incomplete simulation");}catch(e){errors.push(String(e))}finally{Math.random=oldRandom}
return {difficulty,strategy,seed:seed0,months:g.months,steps,reports,gens,stops,decisions,buys,firstM,real:Math.round(E.net(g)/g.cpi),cash:Math.round(g.cash/g.cpi),debt:Math.round(E.totalDebt(g)/g.cpi),properties:g.props.length,biz:g.biz.length,holding:g.holding,history:g.monthly.length,snap,errors};
}
const results=[["lett","bank",41001],["normal","index",41002],["realistisk","index",41003],["normal","property",41004],["realistisk","business",41005],["normal","holding",41006],["lett","index",41002],["realistisk","index",41002],["realistisk","stress",41007]].map(x=>simulate(E,...x));console.log(JSON.stringify(results,null,2));if(results.some(r=>r.errors.length||r.months!==1800||r.history!==1800))process.exitCode=1;
