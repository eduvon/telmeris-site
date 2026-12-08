// Usage: node shoot-options.cjs <demoUrl> <outDir> [--offline]  -> phone-loin.jpg, phone-sizes.jpg
const {chromium}=require('playwright');
const [url,out]=process.argv.slice(2);const offline=process.argv.includes('--offline');
(async()=>{const b=await chromium.launch(process.env.CHANNEL?{channel:process.env.CHANNEL}:{});const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
p.setDefaultTimeout(8000);
if(offline){await p.route(/unsplash/,r=>r.abort());}
const settle=async()=>{await p.waitForLoadState('networkidle').catch(()=>{});await p.evaluate(()=>Promise.all([...document.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r}))));await p.waitForTimeout(1200);};
const scrollTo=(re,off)=>p.evaluate(([src,off])=>{const re=new RegExp(src,'i');const e=[...document.querySelectorAll('legend,h2,h3,span,p,div')].find(x=>re.test(x.textContent.trim())&&x.children.length===0);if(e)window.scrollTo(0,e.getBoundingClientRect().top+scrollY-off);return !!e},[re,off]);
const next=()=>p.getByRole('button',{name:/^next/i}).last().click();
await p.goto(url);await p.getByRole('button',{name:/start my cut sheet/i}).click();
await p.click('text=Custom Half Share');await p.click('text=USE SAMPLE ORDER');
await next();console.log('sizes',await p.evaluate(()=>{const e=[...document.querySelectorAll('h2.subhead')].find(x=>/^Steaks$/i.test(x.textContent.trim()));if(e)window.scrollTo(0,e.getBoundingClientRect().top+scrollY-8);return !!e}));await settle();await p.screenshot({path:`${out}/phone-sizes.jpg`,quality:85});
await next();await next();console.log('loin',await p.evaluate(()=>{const e=[...document.querySelectorAll('legend,.legend,fieldset > *')].find(x=>/^Loin$/i.test(x.textContent.trim()));if(e)window.scrollTo(0,e.getBoundingClientRect().top+scrollY-90);return !!e}));await settle();await p.screenshot({path:`${out}/phone-loin.jpg`,quality:85});
await b.close();})().catch(e=>{console.error(e);process.exit(1)});
