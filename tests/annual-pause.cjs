const fs=require("node:fs");
const E=Function(fs.readFileSync(require("node:path").join(__dirname,"..","engine.js"),"utf8")+"\nreturn engine()")();
function testAnnual(E){
const ok=(v,m)=>{if(!v)throw Error(m)};
let g=E.initial("lett");g.cash=1000000;g.date="2027-12-31";let months=g.months;E.advance(g,1);ok(g.reportDue===2027&&g.annual.length===1&&g.months===months,"default pauses");E.acknowledgeYear(g);ok(!g.reportDue&&g.months===months+1,"manual January settlement");ok(!!E.acknowledgeYear(g)&&g.months===months+1,"no duplicate");
g=E.initial("lett");g.cash=1000000;g.date="2027-12-31";months=g.months;E.advance(g,1,false);ok(!g.reportDue&&g.annual.length===1&&g.annual[0].year===2027&&g.months===months+1,"automatic January settlement");E.advance(g,1,false);ok(g.annual.length===1&&g.months===months+1,"no duplicate automatic");
g=E.initial("lett");g.cash=1000000;g.date="2027-12-31";E.advance(g,7,false);ok(g.date==="2028-01-07"&&!g.reportDue,"continues remaining days");g.date="2028-12-31";E.advance(g,1,true);ok(g.reportDue===2028&&g.annual.length===2,"reenable");
g=E.initial("lett");g.cash=1e7;g.date="2027-12-31";E.holdingAction(g);E.holdingMove(g,"deposit",5e6);E.holdingConfigure(g,"Test","senior","growth",30);E.applyLeaderProfile(g,"growth",false);E.advance(g,1,false);ok(!g.reportDue&&g.holdco.reports.length===1&&g.months===1,"holding report preserved");return "Annual report: 7 checks passed";
}
console.log(testAnnual(E));
