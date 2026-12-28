/* Telmeris quick answers.
   A client-side panel of tappable questions with fixed answers written from the
   Telmeris site's own content. No AI model, no API keys, no backend, nothing is sent anywhere. */
(function () {
  if (window.__telmerisQuickAnswers) return;
  window.__telmerisQuickAnswers = true;

  var EMAIL = 'eric@telmeris.com';
  var topics = [
    {
      id: 'about', label: 'What does Telmeris do?',
      a: 'Telmeris builds focused AI and automation tools that fit into your existing workflows so your team spends less time on busywork. We also build custom software, websites, and mobile applications, and offer consulting on development and architecture.'
    },
    {
      id: 'agent', label: 'What is AI Agent Readiness?',
      a: 'AI Agent Readiness makes your existing website ready for AI agents. Telmeris adds an AI chat assistant trained on your existing content and structures the information (structured data plus a simple llms.txt file) so agents and people can find accurate answers and connect with you, without rebuilding your website. It includes testing with real-style questions and a short handoff. <a href="/ai-agent-ready/">See AI Agent Readiness →</a>'
    },
    {
      id: 'services', label: 'What services do you offer?',
      a: 'AI and automation for workflows (including <a href="/ai-agent-ready/">AI Agent Readiness</a>), custom software, websites, mobile applications, and consulting on development and architecture. <a href="/#services">See our services →</a>'
    },
    {
      id: 'how', label: 'How do you work?',
      a: 'We work in four steps: Assess (map the workflow with your team), Build (a focused solution designed around your systems), Adopt (put it into everyday use with the people who do the work), and Measure (review what changed). The scope and timing depend on the workflow, the systems involved, and your requirements.'
    },
    {
      id: 'meatsheets', label: 'What is MeatSheets?',
      a: 'MeatSheets is a digital cut sheet for farms and ranches. It started with one farm’s beef cut sheet and made it easier for customers to choose their cuts and send clear instructions to the processor. Other farms can use it too. <a href="https://meatsheets.co">Explore MeatSheets →</a>'
    },
    {
      id: 'partners', label: 'Do you work with technology partners?',
      a: 'Yes. Telmeris provides forward-deployed engineering for technology platforms: hands-on technical implementation that connects a platform to a customer’s real systems, data, and day-to-day workflows. <a href="/partners/">For technology partners →</a>'
    },
    {
      id: 'blog', label: 'Do you have a blog?',
      a: 'Yes. The Telmeris blog shares ideas on thoughtful software, AI, and better ways of working, including “The Real Value of AI Is in Rethinking How We Work.” <a href="/blog/">Read the blog →</a>'
    },
    {
      id: 'price', label: 'How much does it cost?',
      a: 'Pricing depends on the work, so it isn’t listed here. Tell us what you’re working on and we’ll reply personally. <a href="mailto:' + EMAIL + '">Email ' + EMAIL + ' ↗</a>'
    },
    {
      id: 'contact', label: 'How do I get in touch?',
      a: 'Email <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>, or use the <a href="/#contact">contact form</a> on the site. We reply personally, usually within one business day.'
    }
  ];

  var css = ''
    + '.tcd-launcher{position:fixed;right:20px;bottom:20px;z-index:50;display:inline-flex;align-items:center;gap:9px;border:1px solid #e8bd63;background:linear-gradient(110deg,#f2d28b,#e8bd63);color:#171a35;border-radius:999px;padding:12px 18px;font:700 13px Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;cursor:pointer;box-shadow:0 8px 24px rgba(23,26,59,.16)}'
    + '.tcd-launcher:hover{background:linear-gradient(110deg,#f5da9e,#eec772)}'
    + '.tcd-launcher:focus-visible,.tcd-panel button:focus-visible,.tcd-panel a:focus-visible{outline:2px solid #674080;outline-offset:3px}'
    + '.tcd-panel{position:fixed;right:20px;bottom:76px;z-index:51;width:min(370px,calc(100vw - 32px));max-height:min(600px,calc(100vh - 110px));display:flex;flex-direction:column;background:#ffffff;color:#171a3b;border:1px solid #ded8df;border-radius:18px;box-shadow:0 20px 50px rgba(23,26,59,.16);overflow:hidden;font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}'
    + '.tcd-panel[hidden],.tcd-launcher[hidden]{display:none!important}'
    + '.tcd-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-bottom:1px solid #ded8df;background:#fbf9f6}'
    + '.tcd-title{font-family:Georgia,"Times New Roman",serif;font-size:17px;font-weight:400;margin:0;color:#171a3b}'
    + '.tcd-close{background:none;border:0;color:#5b5872;font-size:22px;line-height:1;cursor:pointer;padding:4px 6px;border-radius:8px}.tcd-close:hover{color:#171a3b}'
    + '.tcd-body{flex:1;overflow-y:auto;padding:14px 16px 16px;display:flex;flex-direction:column;gap:12px}'
    + '.tcd-answer{padding:12px 14px;border-radius:14px;background:#f1edf6;border:1px solid #e9e1f0;color:#292b4b;font-size:13.5px;line-height:1.55}'
    + '.tcd-answer[hidden]{display:none!important}'
    + '.tcd-answer strong{display:block;margin-bottom:6px;color:#171a3b;font-weight:650}'
    + '.tcd-answer a{color:#674080;text-decoration:underline}'
    + '.tcd-qs{display:flex;flex-direction:column;gap:6px}'
    + '.tcd-q{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;text-align:left;border:1px solid #bda5cf;background:#ffffff;color:#292b4b;border-radius:12px;padding:9px 12px;font:500 13px inherit;cursor:pointer}'
    + '.tcd-q:hover{background:#f1edf6}'
    + '.tcd-q[aria-expanded="true"]{background:#e9e1f0;border-color:#674080;color:#171a3b}'
    + '.tcd-q:after{content:"+";color:#674080;font-weight:600}.tcd-q[aria-expanded="true"]:after{content:"−"}'
    + '.tcd-foot{padding:0 16px 14px;color:#5b5872;font-size:12px;line-height:1.45}.tcd-foot a{color:#674080;text-decoration:underline}'
    + '@media(max-width:600px){.tcd-launcher{right:12px;bottom:12px;width:50px;height:50px;padding:0;justify-content:center;gap:0}.tcd-launcher>span{display:none}.tcd-launcher svg{width:21px;height:21px}.tcd-panel{right:10px;left:10px;bottom:66px;width:auto;max-height:min(75vh,560px)}}'
    + '@media(prefers-reduced-motion:no-preference){.tcd-panel{animation:tcd-in .18s ease-out}@keyframes tcd-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}}';

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function init() {
    document.body.style.paddingBottom = window.innerWidth > 600 ? '64px' : '56px';
    var style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);

    var launcher = el('button', 'tcd-launcher', '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9.2 9.2a2.8 2.8 0 1 1 3.9 2.6c-.7.3-1.1.9-1.1 1.6v.3" stroke="#171a35" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="17" r="1.1" fill="#171a35"/><circle cx="12" cy="12" r="9" stroke="#171a35" stroke-width="1.8"/></svg><span>Quick answers</span>');
    launcher.type = 'button';
    launcher.setAttribute('aria-expanded', 'false');
    launcher.setAttribute('aria-controls', 'tcd-panel');
    launcher.setAttribute('aria-label', 'Quick answers about Telmeris');

    var panel = el('div', 'tcd-panel');
    panel.id = 'tcd-panel'; panel.hidden = true;
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-labelledby', 'tcd-title');
    panel.innerHTML = ''
      + '<div class="tcd-head"><h2 class="tcd-title" id="tcd-title" tabindex="-1">Quick answers about Telmeris</h2><button type="button" class="tcd-close" aria-label="Close quick answers">×</button></div>'
      + '<div class="tcd-body">'
      + '<div class="tcd-answer" id="tcd-answer" aria-live="polite" hidden></div>'
      + '<div class="tcd-qs" role="group" aria-label="Questions"></div>'
      + '</div>'
      + '<div class="tcd-foot">Have a different question? Email <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.</div>';

    document.body.appendChild(launcher);
    document.body.appendChild(panel);

    var body = panel.querySelector('.tcd-body'), answer = panel.querySelector('.tcd-answer');
    var qs = panel.querySelector('.tcd-qs'), title = panel.querySelector('.tcd-title');
    var buttons = [];

    topics.forEach(function (t) {
      var b = el('button', 'tcd-q'); b.type = 'button'; b.textContent = t.label;
      b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'tcd-answer');
      b.addEventListener('click', function () {
        var wasOpen = b.getAttribute('aria-expanded') === 'true';
        buttons.forEach(function (o) { o.setAttribute('aria-expanded', 'false'); });
        if (wasOpen) { answer.hidden = true; answer.innerHTML = ''; return; }
        b.setAttribute('aria-expanded', 'true');
        answer.innerHTML = '<strong>' + t.label + '</strong>' + t.a;
        answer.hidden = false;
        body.scrollTop = 0;
      });
      buttons.push(b); qs.appendChild(b);
    });

    function open() {
      panel.hidden = false; launcher.hidden = true; launcher.setAttribute('aria-expanded', 'true');
      title.focus();
    }
    function close() { panel.hidden = true; launcher.hidden = false; launcher.setAttribute('aria-expanded', 'false'); launcher.focus(); }
    launcher.addEventListener('click', open);
    panel.querySelector('.tcd-close').addEventListener('click', close);
    panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
