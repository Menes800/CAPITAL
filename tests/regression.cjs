const fs=require("node:fs");
const E=Function(fs.readFileSync(require("node:path").join(__dirname,"..","engine.js"),"utf8")+"\nreturn engine()")();
function regression(E){
 const ok=(v,m)=>{if(!v)throw Error(m)};
 const make=()=>{let g=E.initial();g.cash=4e6;ok(!E.holdingAction(g),"establish");ok(!E.holdingMove(g,"deposit",2e6),"deposit");return g};
 let g=make();ok(!E.holdingPurchase(g,"business","facility",100,5),"buy subsidiary");let b=g.biz[0];
 ok(!E.businessAction(g,b.id,"companyLoan"),"company loan");ok(!!E.businessAction(g,b.id,"dividend"),"borrowed money is not profit");
 ok(!E.holdingMove(g,"toSub",100000,String(b.id)),"capital");ok(!!E.holdingMove(g,"fromSub",10000,String(b.id)),"capital is not profit");
 ok(!E.holdingPurchase(g,"property","studio",50,25),"property");let l=E.loans(g).find(l=>l.id.startsWith("property:"));g.holdco.reserve=l.amount+100;ok(!!E.repayLoan(g,l.id,l.amount),"buffer protection");
 g=make();g.cash=-50000;g.insolvent=true;ok(!E.rescue(g,"holding")&&!g.insolvent&&g.cash>=0,"liquidity rescue");ok(g.holding,"holding preserved");
 g=make();g.age=45;g.job=4;g.experience=300;g.skill=40;g.status="jobb";ok(!E.career(g,"quit"),"quit");ok(!!E.jobOffer(g,4).error,"no immediate director return");
 ok(!E.savePlan(g,{owner:"holding",ticker:"BANK",amount:1000,mode:"fixed",every:1,buffer:3}),"holding bank plan");
 let n=E.net(g);g.age=70;ok(!E.inherit(g)&&g.job===0&&g.skill===0&&Math.abs(E.net(g)-n)<.01,"inheritance");
 g=make();ok(!E.holdingPurchase(g,"business","facility",100,5),"consolidation setup");b=g.biz[0];b.earned=20000;b.reserve+=30000;let p=E.holdingPeriod(g);ok(!E.businessAction(g,b.id,"dividend"),"earned dividend");ok(Math.abs(E.holdingPeriod(g).consolidated-p.consolidated)<.02,"internal dividend eliminated");
 return "8 targeted regression scenarios passed";
}
console.log(regression(E));
