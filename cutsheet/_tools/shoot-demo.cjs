// Usage: node shoot-demo.cjs <demoUrl> <outDir> [--offline]
// Takes the 3 marketing-page phone screenshots from the cut-sheet demo.
const {chromium}=require('playwright');const fs=require('fs');
const [url,out]=process.argv.slice(2);const offline=process.argv.includes('--offline');
(async()=>{const b=await chromium.launch(process.env.CHANNEL?{channel:process.env.CHANNEL}:{});const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
p.setDefaultTimeout(8000);
if(offline){await p.route(/unsplash/,r=>r.abort());p.on('load',()=>p.addStyleTag({content:'img{opacity:0}'}).catch(()=>{}));}
const settle=async()=>{await p.waitForLoadState('networkidle').catch(()=>{});await p.evaluate(()=>Promise.all([...document.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r}))));await p.waitForTimeout(1200);};
const hideDock=()=>p.addStyleTag({content:'.skip-link{display:none!important}'});
await p.goto(url);await settle();await p.screenshot({path:`${out}/phone-welcome.jpg`,quality:85});
await p.getByRole('button',{name:/start my cut sheet/i}).click();
await p.click('text=Custom Half Share');await p.click('text=USE SAMPLE ORDER');
const next=()=>p.getByRole('button',{name:/^next/i}).last().click();
await next();await next();
await p.evaluate(()=>window.scrollTo(0,0));await settle();await p.screenshot({path:`${out}/phone-front.jpg`,quality:85});
// Front cuts: scroll so the rib choice (with its photo) sits mid-screen
await p.evaluate(()=>{const e=[...document.querySelectorAll('*')].find(x=>x.children.length===0&&/^Rib\s*[—-]\s*pick one$/i.test(x.textContent.trim()));if(e)window.scrollTo(0,e.getBoundingClientRect().top+scrollY-130)});
await settle();await p.screenshot({path:`${out}/phone-choice.jpg`,quality:85});
for(let i=0;i<4;i++) await next();
const fill=p.getByText(/fill in sample contact/i);if(await fill.count())await fill.click();
await p.getByRole('button',{name:/submit cut sheet/i}).click();
await p.getByRole('button',{name:/^submit$/i}).click();
await p.getByText('Cut sheet submitted').waitFor();
await p.evaluate(()=>window.scrollTo(0,0));await settle();
await p.screenshot({path:`${out}/phone-done.jpg`,quality:85});
await b.close();console.log('ok');})().catch(e=>{console.error(e);process.exit(1)});
