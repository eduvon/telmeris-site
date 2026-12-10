// Usage: node record-demo.cjs <demoUrl> <outDir> [--offline]
// Records a silent phone-size click-through to <outDir>/demo.webm (390x844; upscale to 780 wide and trim idle time with ffmpeg)
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const [url,out]=process.argv.slice(2);const offline=process.argv.includes('--offline');
(async()=>{
const b=await chromium.launch(process.env.CHANNEL?{channel:process.env.CHANNEL}:{});
const vp={width:390,height:844};
const ctx=await b.newContext({viewport:vp,deviceScaleFactor:2,recordVideo:{dir:out,size:vp}});
const p=await ctx.newPage();p.setDefaultTimeout(10000);
if(offline) await p.route(/unsplash/,r=>r.abort());
// warm photos so they don't pop in on camera
const wait=ms=>p.waitForTimeout(ms);
const settle=async()=>{await p.evaluate(()=>Promise.all([...document.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r}))));};
const glide=async(y,ms=900)=>{await p.evaluate(([y,ms])=>new Promise(res=>{const s=scrollY,t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/ms),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;scrollTo(0,s+(y-s)*e);k<1?requestAnimationFrame(f):res()};requestAnimationFrame(f)}),[y,ms]);};
const glideTo=async(sel,off=140,ms=900)=>{const y=await p.evaluate(([sel,off])=>{const re=new RegExp(sel,'i');const e=[...document.querySelectorAll('legend,h2,h3,.subhead')].find(x=>re.test(x.textContent.trim()));return e?e.getBoundingClientRect().top+scrollY-off:null},[sel,off]);if(y!=null)await glide(Math.max(0,y),ms);};
const tap=async(loc)=>{const l=typeof loc==='string'?p.locator('text='+loc).first():loc;await l.scrollIntoViewIfNeeded();const bx=await l.boundingBox();if(bx){await p.mouse.move(bx.x+bx.width/2,bx.y+bx.height/2,{steps:8});}await wait(250);await l.click();};
const next=async()=>{await wait(500);await p.getByRole('button',{name:/^next/i}).last().click();await wait(400);await p.evaluate(()=>scrollTo(0,0));await settle();await wait(700);};
await p.goto(url);await p.waitForLoadState('networkidle').catch(()=>{});await settle();await wait(2600);
await tap(p.getByRole('button',{name:/start my cut sheet/i}));await settle();await wait(1200);
await tap('Custom Half Share');await wait(700);
await tap(p.getByRole('button',{name:/use sample order/i}));await wait(900);
await next(); // sizes
await glideTo('^Steaks$',8);await wait(500);await tap('1 1/4 inch');await wait(1600);
await next(); // front
await glideTo('^Rib\\s*[—-]\\s*pick one$',120);await wait(400);await tap('Cap-off Ribeye');await wait(1700);
await next(); // loin
await glideTo('^Loin$',90);await wait(400);await tap('Filet, Strip');await wait(1700);
await next(); await wait(300); // round
await next(); await wait(300); // ground
await next(); // finish
await tap(p.getByText(/fill in sample contact/i));await wait(900);
const sub=p.getByRole('button',{name:/submit cut sheet/i});await tap(sub);await wait(900);
await tap(p.getByRole('button',{name:/^submit$/i}));
await p.getByText('Cut sheet submitted').waitFor();await p.evaluate(()=>scrollTo(0,0));await settle();await wait(1200);
await glideTo('^About ',150,1100);await wait(3000);
const v=p.video();await ctx.close();await b.close();
fs.renameSync(await v.path(),path.join(out,'demo.webm'));console.log('ok');
})().catch(e=>{console.error(e);process.exit(1)});
