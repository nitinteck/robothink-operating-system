function simulateContract() {
  // In-memory reference model. No external services or real advertising.
  const tasks = new Map(), attempts = new Map(), approvals = new Map(), seen = new Map();
  const results = [];
  let seq = 0;
  const must = (ok, code) => { if (!ok) throw new Error(code); };
  const add = (id, deps = [], action = null) => tasks.set(id, {id, rev:1, state:"PLANNED", deps, action, active:null, artifact:null, needs:null});
  const task = id => { const t = tasks.get(id); must(t, "UNKNOWN_WORK"); return t; };
  const ready = id => { const t=task(id); must(["PLANNED","READY","BLOCKED","REVISION_REQUIRED"].includes(t.state), "BAD_STATE"); must(!t.needs,"INPUT_REQUIRED"); must(t.deps.every(d=>task(d).state==="ACCEPTED"),"DEPENDENCY_NOT_ACCEPTED"); t.state="READY"; };
  const claim = (id,event,actor) => {
    if(seen.has(event)){const old=seen.get(event);must(old.id===id,"EVENT_CONFLICT");return old;}
    const t=task(id); must(t.state==="READY" && !t.active,"NOT_CLAIMABLE");
    const e={id, run:`E-${++seq}`, rev:t.rev, actor, state:"CLAIMED"};
    attempts.set(e.run,e); seen.set(event,e); t.active=e.run; t.state="RUNNING"; return e;
  };
  const current = (run,actor) => {
    const e=attempts.get(run); must(e,"UNKNOWN_EXECUTION"); const t=task(e.id);
    must(e.actor===actor,"FORBIDDEN");
    must(t.active===run && e.rev===t.rev && ["CLAIMED","RUNNING"].includes(e.state),"STALE_EXECUTION");
    return [e,t];
  };
  const get = (run,actor) => {const [e,t]=current(run,actor); e.state="RUNNING"; return t.deps.map(id=>task(id).artifact);};
  const block = (run,actor,question) => {const [e,t]=current(run,actor);must(question.length>0,"EMPTY_QUESTION"); e.state="BLOCKED";t.active=null;t.state="BLOCKED";t.needs=question;};
  const answer = (id,actor) => {const t=task(id);must(actor==="human:authority","FORBIDDEN");must(t.state==="BLOCKED"&&t.needs,"NO_QUESTION");t.needs=null;t.rev++;};
  const submit = (run,actor,ref) => {const [e,t]=current(run,actor);must(ref.startsWith("synthetic://"),"BAD_ARTIFACT");e.state="SUBMITTED";t.active=null;t.state="SUBMITTED";t.artifact={ref,rev:t.rev,producer:actor,run};};
  const verify = (id,actor,rev,pass) => {
    const t=task(id); must(t.state==="SUBMITTED"&&t.rev===rev,"STALE_RESULT");
    must(actor==="reviewer:neon"&&actor!==t.artifact.producer,"FORBIDDEN_REVIEW");
    t.state=pass?"ACCEPTED":"REVISION_REQUIRED";
    if(!pass)t.rev++;
  };
  const authorize = (id,actor,scope) => {const t=task(id);must(actor==="human:authority","FORBIDDEN");must(t.action&&t.action===scope,"SCOPE_MISMATCH");approvals.set(id,{rev:t.rev,scope,used:false});};
  const publish = (run,actor,scope) => {const [e,t]=current(run,actor);const a=approvals.get(t.id);must(a&&a.rev===t.rev&&a.scope===scope&&t.action===scope&&!a.used,"APPROVAL_REQUIRED");a.used=true;e.effect="UNKNOWN";};
  const uncertain = (run,actor) => {const [e,t]=current(run,actor);must(e.effect==="UNKNOWN","NO_EFFECT");e.state="UNCERTAIN";t.active=null;t.state="RECONCILE";};
  const check = (name,fn,expected="PASS") => {try {fn();results.push({name,pass:expected==="PASS",observed:"PASS",expected});}catch(e){results.push({name,pass:e.message===expected,observed:e.message,expected});}};
  add("W-research"); add("W-video",["W-research"]); add("W-launch",["W-video"],"demo-ad-v1:GBP500");
  ready("W-research");
  const e1=claim("W-research","event-1","chatgpt:research");
  check("Duplicate webhook returns existing attempt",()=>must(claim("W-research","event-1","chatgpt:research").run===e1.run,"DUPLICATE"));
  check("Distinct event cannot claim active work",()=>claim("W-research","event-2","chatgpt:research"),"NOT_CLAIMABLE");
  check("Wrong worker cannot retrieve inputs",()=>get(e1.run,"claude:video"),"FORBIDDEN");
  check("Dependent work cannot start before acceptance",()=>ready("W-video"),"DEPENDENCY_NOT_ACCEPTED");
  check("Missing information blocks work",()=>{get(e1.run,"chatgpt:research");block(e1.run,"chatgpt:research","Confirm fictional camp date");must(task("W-research").state==="BLOCKED","BAD_STATE");});
  check("Blocked work cannot be dispatched without answer",()=>ready("W-research"),"INPUT_REQUIRED");
  check("Unauthorised actor cannot resolve question",()=>answer("W-research","chatgpt:research"),"FORBIDDEN");
  check("Authorised answer creates a new revision",()=>{answer("W-research","human:authority");ready("W-research");must(task("W-research").rev===2,"BAD_REV");});
  const e2=claim("W-research","event-3","chatgpt:research");
  check("Late output from previous attempt rejected",()=>submit(e1.run,"chatgpt:research","synthetic://old"),"STALE_EXECUTION");
  check("Research submission is not acceptance",()=>{submit(e2.run,"chatgpt:research","synthetic://research-v2");must(task("W-research").state==="SUBMITTED","BAD_STATE");});
  check("Maker cannot approve its own result",()=>verify("W-research","chatgpt:research",2,true),"FORBIDDEN_REVIEW");
  check("Independent rejection creates correction revision",()=>{verify("W-research","reviewer:neon",2,false);ready("W-research");must(task("W-research").rev===3,"BAD_REV");});
  const e3=claim("W-research","event-4","chatgpt:research");
  submit(e3.run,"chatgpt:research","synthetic://research-v3");
  check("Stale verification rejected",()=>verify("W-research","reviewer:neon",2,true),"STALE_RESULT");
  check("Accepted output unlocks another harness",()=>{verify("W-research","reviewer:neon",3,true);ready("W-video");});
  const e4=claim("W-video","event-5","claude:video");
  check("Second harness receives exact accepted revision",()=>must(get(e4.run,"claude:video")[0].ref==="synthetic://research-v3","WRONG_VERSION"));
  submit(e4.run,"claude:video","synthetic://video-v1");
  verify("W-video","reviewer:neon",1,true);ready("W-launch");
  const e5=claim("W-launch","event-6","muse:dispatch");
  check("Accepted creative does not authorise publishing",()=>publish(e5.run,"muse:dispatch","demo-ad-v1:GBP500"),"APPROVAL_REQUIRED");
  check("Non-human cannot issue approval",()=>authorize("W-launch","muse:dispatch","demo-ad-v1:GBP500"),"FORBIDDEN");
  authorize("W-launch","human:authority","demo-ad-v1:GBP500");
  check("Approval cannot be used for a higher budget",()=>publish(e5.run,"muse:dispatch","demo-ad-v1:GBP600"),"APPROVAL_REQUIRED");
  check("Exact approved action can be initiated",()=>publish(e5.run,"muse:dispatch","demo-ad-v1:GBP500"));
  check("Consumed approval cannot be used twice",()=>publish(e5.run,"muse:dispatch","demo-ad-v1:GBP500"),"APPROVAL_REQUIRED");
  check("Unknown external outcome goes to reconciliation",()=>{uncertain(e5.run,"muse:dispatch");must(task("W-launch").state==="RECONCILE","BAD_STATE");});
  check("Uncertain publication cannot be blindly retried",()=>claim("W-launch","event-7","muse:dispatch"),"NOT_CLAIMABLE");
  return {total:results.length,passed:results.filter(r=>r.pass).length,results,scope:"Single-process synthetic reference model. No real harness, provider, network, persistence, concurrency or external action."};
}
const result = simulateContract();
console.log(JSON.stringify(result, null, 2));
if (result.passed !== result.total) process.exitCode = 1;
