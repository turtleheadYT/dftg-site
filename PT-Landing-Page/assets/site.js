:root {
  color-scheme: dark;
  --bg: #08090c;
  --panel: #111319;
  --text: #f4f2ed;
  --muted: #a2a3a8;
  --gold: #d6b77a;
  --line: rgba(255,255,255,.12);
  font-family: "DM Sans", sans-serif;
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 90px; }
body { margin: 0; background: var(--bg); color: var(--text); }
a { color: inherit; text-decoration: none; }
.site-shell { overflow: hidden; }
.topbar { position: absolute; z-index: 5; top: 0; left: 0; width: 100%; min-height: 86px; padding: 0 7vw; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,.09); background: rgba(8,9,12,.35); backdrop-filter: blur(18px); }
.brand { display: inline-flex; align-items: center; gap: 12px; font: 700 15px Manrope, sans-serif; letter-spacing: -.03em; }
.brand-logo { width: 34px; height: 34px; display: block; object-fit: contain; flex: 0 0 auto; }
.nav { display: flex; align-items: center; gap: 38px; color: #c3c3c5; font-size: 13px; }
.nav a { transition: color .2s ease; }
.nav a:hover, .email-link:hover { color: var(--gold); }
.nav-contact { color: var(--text) !important; }
.nav-contact span { color: var(--gold); margin-left: 5px; }
.menu-toggle { display: none; }
.hero { min-height: 760px; height: min(920px, 100svh); position: relative; display: flex; align-items: center; padding: 130px 12vw 100px; isolation: isolate; background: radial-gradient(ellipse at 76% 48%, rgba(73,65,55,.32), transparent 32%), radial-gradient(ellipse at 70% 60%, rgba(25,38,58,.45), transparent 55%), linear-gradient(115deg,#08090c 12%,#10131a 62%,#090b10); }
.hero::before { content: ""; position: absolute; z-index: -1; inset: 0; background: linear-gradient(90deg,rgba(8,9,12,.98) 0%,rgba(8,9,12,.83) 37%,rgba(8,9,12,.2) 100%), url("./images/hero-background.png") center/cover no-repeat; opacity: .82; }
.hero::after { content: ""; position: absolute; z-index: -1; inset: 0; background: linear-gradient(0deg,var(--bg),transparent 22%,transparent 78%,rgba(8,9,12,.28)); }
.hero-glow { position: absolute; z-index: -1; width: 460px; height: 460px; right: 10%; top: 22%; border-radius: 50%; background: rgba(190,151,88,.08); filter: blur(100px); }
.hero-content { max-width: 650px; }
.eyebrow,.section-kicker,.project-label,.hero-note,.project-index { font-size: 10px; letter-spacing: .2em; text-transform: uppercase; color: var(--gold); }
.eyebrow { display: flex; align-items: center; gap: 10px; margin: 0 0 27px; }
.status-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--gold); box-shadow: 0 0 14px var(--gold); }
h1,h2,h3,p { margin-top: 0; }
h1,h2,h3 { font-family: Manrope, sans-serif; }
h1 { margin-bottom: 24px; font-size: clamp(48px,6.4vw,86px); line-height: 1.06; letter-spacing: -.075em; font-weight: 600; }
h1 span,h2 span { color: var(--gold); }
.hero-copy { max-width: 420px; margin-bottom: 35px; color: #b6b7bb; font-size: 16px; line-height: 1.8; }
.primary-button { display: inline-flex; align-items: center; gap: 28px; padding: 15px 19px; border: 1px solid rgba(214,183,122,.55); border-radius: 4px; color: var(--text); font-size: 12px; transition: background .2s,border-color .2s; }
.primary-button span { color: var(--gold); font-size: 17px; }
.primary-button:hover { background: rgba(214,183,122,.1); border-color: var(--gold); }
.hero-note { position: absolute; right: 7vw; bottom: 58px; display: flex; gap: 26px; color: rgba(255,255,255,.42); font-size: 8px; }
.scroll-cue { position: absolute; left: 7vw; bottom: 52px; display: flex; align-items: center; gap: 12px; color: #888b91; font-size: 10px; }
.scroll-cue span { width: 32px; height: 1px; background: var(--gold); }
.section { padding: 130px 12vw; }
.about-section { background: #0c0e13; }
.section-kicker { margin-bottom: 55px; color: #8f9095; }
.about-layout,.contact-layout { display: grid; grid-template-columns: 1.1fr .9fr; gap: 10%; align-items: end; }
h2 { margin-bottom: 0; font-size: clamp(38px,5vw,64px); line-height: 1.12; letter-spacing: -.065em; font-weight: 600; }
.about-copy { max-width: 440px; color: var(--muted); font-size: 14px; line-height: 1.9; }
.about-copy .lead { color: var(--text); font: 600 19px/1.5 Manrope,sans-serif; letter-spacing: -.03em; }
.projects-section { background: var(--bg); }
.section-heading { display: flex; align-items: end; justify-content: space-between; gap: 30px; margin-bottom: 45px; }
.section-heading .section-kicker { margin-bottom: 20px; }
.section-heading h2 { font-size: clamp(34px,4vw,52px); }
.section-heading > p { margin: 0 0 5px; color: var(--muted); font-size: 13px; }
.project-card { min-height: 300px; position: relative; display: grid; grid-template-columns: 1fr 1fr; align-items: center; overflow: hidden; border: 1px solid var(--line); border-radius: 8px; background: linear-gradient(110deg,#141720,#0e1016); }
.project-art { height: 100%; min-height: 300px; position: relative; display: grid; place-items: center; overflow: hidden; background: radial-gradient(ellipse at center,rgba(113,99,76,.25),transparent 62%); }
.project-orbit { position: absolute; width: 210px; height: 210px; border: 1px solid rgba(214,183,122,.28); border-radius: 50%; transform: rotate(-28deg) scaleY(.42); }
.orbit-two { width: 270px; height: 270px; transform: rotate(35deg) scaleY(.42); border-color: rgba(214,183,122,.15); }
.project-star { color: var(--gold); font-size: 62px; text-shadow: 0 0 35px rgba(214,183,122,.45); }
.project-info { padding: 50px 55px; }
.project-label { color: var(--gold); font-size: 9px; }
.project-info h3 { margin: 18px 0 10px; font-size: 27px; letter-spacing: -.05em; }
.project-info p { max-width: 300px; margin: 0; color: var(--muted); font-size: 13px; line-height: 1.8; }
.project-index { position: absolute; right: 25px; bottom: 22px; color: #777980; font-size: 8px; }
.contact-section { padding: 120px 12vw 140px; background: #11141b; }
.contact-section .section-kicker { margin-bottom: 45px; }
.contact-copy { max-width: 410px; color: var(--muted); font-size: 14px; line-height: 1.8; }
.email-link { display: inline-flex; gap: 12px; align-items: center; margin-top: 16px; padding-bottom: 8px; border-bottom: 1px solid rgba(214,183,122,.5); color: var(--text); font-size: 13px; transition: color .2s; }
.email-link span { color: var(--gold); }
.footer { min-height: 105px; padding: 25px 7vw; display: flex; align-items: center; justify-content: space-between; gap: 20px; border-top: 1px solid var(--line); }
.footer-brand { font-size: 13px; }
.footer-brand .brand-logo { width: 29px; height: 29px; }
.footer p,.copyright { margin: 0; color: #777980; font-size: 10px; }
@media (max-width: 760px) {
  .topbar { min-height: 72px; padding: 0 6vw; }
  .menu-toggle { width: 42px; height: 42px; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 6px; border: 1px solid var(--line); border-radius: 5px; background: transparent; }
  .menu-toggle span { width: 17px; height: 1px; background: var(--text); }
  .nav { position: absolute; top: 71px; left: 0; right: 0; display: none; flex-direction: column; align-items: stretch; gap: 0; padding: 10px 6vw 20px; border-bottom: 1px solid var(--line); background: rgba(8,9,12,.97); }
  .nav.open { display: flex; }
  .nav a { padding: 14px 0; }
  .hero { min-height: 700px; height: 92svh; padding: 120px 7vw 110px; }
  .hero::before { background-position: 62% center; opacity: .55; }
  h1 { font-size: clamp(45px,12vw,68px); }
  .hero-copy { font-size: 14px; }
  .hero-note { display: none; }
  .scroll-cue { left: 7vw; bottom: 38px; }
  .section,.contact-section { padding: 90px 7vw; }
  .section-kicker { margin-bottom: 38px; }
  .about-layout,.contact-layout { grid-template-columns: 1fr; gap: 30px; align-items: start; }
  .about-copy { max-width: 100%; }
  .section-heading { align-items: start; flex-direction: column; }
  .project-card { grid-template-columns: 1fr; }
  .project-art { min-height: 210px; }
  .project-info { padding: 28px 28px 55px; }
  .footer { padding: 28px 7vw; align-items: flex-start; flex-direction: column; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *,*::before,*::after { transition-duration: .01ms !important; animation-duration: .01ms !important; }
}


/* Reference-inspired home page */
.topbar{min-height:96px;padding:0 5vw;border:0;background:linear-gradient(180deg,rgba(4,5,8,.62),transparent);backdrop-filter:none}
.brand{gap:14px;font-size:16px;font-weight:500;letter-spacing:.08em}.brand-logo{width:48px;height:48px}
.nav{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);gap:0;padding:0 15px;min-height:48px;border:1px solid rgba(255,255,255,.13);border-radius:28px;background:rgba(12,13,17,.58);backdrop-filter:blur(16px);color:#e5e5e7}
.nav a{min-width:105px;padding:15px 18px;text-align:center;font-size:13px}.nav a.active{position:relative;color:#fff}.nav a.active:after{content:"";position:absolute;bottom:0;left:30%;width:40%;height:2px;background:#f4f4f4}.nav-contact{color:inherit!important}
.topbar-cta{display:inline-flex;align-items:center;gap:18px;padding:13px 20px;border:1px solid rgba(255,255,255,.18);border-radius:28px;background:rgba(12,13,17,.38);color:#eee;font-size:13px}.topbar-cta:hover,.secondary-button:hover{background:rgba(255,255,255,.1)}
.hero{min-height:760px;height:100svh;max-height:1100px;padding:145px 7.7vw 185px;align-items:flex-start;background:#050609}
.hero:before{background:linear-gradient(90deg,rgba(3,4,7,.78),rgba(3,4,7,.42) 39%,rgba(3,4,7,.04) 78%),linear-gradient(0deg,rgba(3,4,7,.32),transparent 38%),url("./images/hero-background.png") center/cover no-repeat;opacity:1}
.hero:after{background:linear-gradient(180deg,rgba(3,4,7,.12),transparent 35%,rgba(3,4,7,.28))}.hero-glow{display:none}
.hero-content{max-width:650px;margin-top:45px}.eyebrow{gap:16px;margin-bottom:27px;color:#f0f0f0;font-size:12px;letter-spacing:.34em}.status-dot{display:none}.eyebrow-line{display:inline-block;width:82px;height:1px;background:rgba(255,255,255,.48)}
h1{margin-bottom:15px;font-size:clamp(56px,6.1vw,88px);font-weight:500;letter-spacing:-.055em;line-height:1.12}h1 span{color:var(--text)}
.hero-copy{max-width:430px;margin-bottom:29px;color:rgba(239,239,242,.72);font-size:21px;line-height:1.45}
.hero-actions{display:flex;flex-wrap:wrap;gap:18px;align-items:center}
.primary-button{min-height:52px;padding:14px 25px;gap:22px;border:1px solid #f2f2f2;border-radius:30px;background:#f3f3f3;color:#111216;font-size:14px;font-weight:600}.primary-button span{color:#111216;font-size:20px}.primary-button:hover{background:#ddd;border-color:#ddd}
.secondary-button{display:inline-flex;justify-content:center;align-items:center;min-width:150px;min-height:52px;padding:13px 25px;border:1px solid rgba(255,255,255,.2);border-radius:30px;background:rgba(8,9,12,.26);color:#eee;font-size:14px}
.feature-cards{position:absolute;left:6.7vw;right:6.7vw;bottom:65px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2.7vw}
.feature-card{min-height:144px;padding:22px 30px;border:1px solid rgba(255,255,255,.14);border-radius:17px;background:rgba(15,16,20,.65);backdrop-filter:blur(17px);box-shadow:0 12px 45px rgba(0,0,0,.18)}
.feature-card svg{width:31px;height:31px;margin-bottom:12px;color:#f1f1f2;fill:none}.feature-card h2{margin:0 0 5px;font-size:19px;line-height:1.25;letter-spacing:-.025em;font-weight:600}.feature-card p{margin:0;color:rgba(239,239,242,.78);font-size:13px;line-height:1.5}
.scroll-cue{left:50%;bottom:17px;width:38px;height:38px;justify-content:center;border:1px solid rgba(255,255,255,.2);border-radius:50%;color:#fff;transform:translateX(-50%)}.scroll-cue span{width:auto;height:auto;background:none;font-size:22px;line-height:1}
.footer{min-height:76px;padding:20px 6.7vw;border:0;background:#08090c}.footer .copyright{color:#85868c;font-size:12px;letter-spacing:.04em}.footer-top{color:#8b8c91;font-size:12px}
@media(max-width:900px){.topbar{padding:0 4vw}.nav a{min-width:75px;padding:14px 12px}.hero{padding-left:7vw;padding-right:7vw}.feature-cards{left:5vw;right:5vw;gap:14px}.feature-card{padding:19px 20px}}
@media(max-width:760px){
.topbar{min-height:72px;padding:0 6vw}.brand{font-size:14px}.brand-logo{width:39px;height:39px}
.menu-toggle{width:42px;height:42px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:6px;border:1px solid var(--line);border-radius:50%;background:rgba(10,11,14,.55)}
.menu-toggle span{width:17px;height:1px;background:var(--text)}
.nav{position:absolute;top:71px;left:0;right:0;transform:none;display:none;flex-direction:column;align-items:stretch;gap:0;padding:10px 6vw 20px;border:0;border-bottom:1px solid var(--line);border-radius:0;background:rgba(8,9,12,.97)}
.nav.open{display:flex}.nav a{min-width:0;padding:14px 0;text-align:left}.nav a.active:after{display:none}.topbar-cta{display:none}
.hero{min-height:850px;height:auto;max-height:none;padding:135px 7vw 30px;display:block}.hero:before{background-position:62% center;opacity:.88}.hero-content{margin-top:40px}
h1{font-size:clamp(48px,11vw,70px)}.hero-copy{font-size:18px}
.feature-cards{position:relative;left:auto;right:auto;bottom:auto;grid-template-columns:1fr;gap:12px;margin-top:75px}
.feature-card{min-height:112px;padding:17px 20px}.feature-card svg{width:27px;height:27px;margin-bottom:7px}.feature-card h2{font-size:17px}.feature-card p{font-size:12px}
.scroll-cue{display:none}.footer{padding:23px 7vw}.footer-top{display:none}
}


/* Subtle liquid-glass controls */
.nav,.topbar-cta,.primary-button,.secondary-button,.scroll-cue,.menu-toggle{position:relative;isolation:isolate;overflow:hidden;-webkit-backdrop-filter:blur(22px) saturate(155%);backdrop-filter:blur(22px) saturate(155%);box-shadow:inset 0 1px 0 rgba(255,255,255,.20),inset 0 -1px 0 rgba(255,255,255,.035),0 8px 28px rgba(0,0,0,.18)}
.nav{background:linear-gradient(135deg,rgba(255,255,255,.105),rgba(255,255,255,.025) 48%,rgba(255,255,255,.065)),rgba(10,12,17,.48);border-color:rgba(255,255,255,.19)}
.topbar-cta,.secondary-button,.scroll-cue,.menu-toggle{background:linear-gradient(135deg,rgba(255,255,255,.105),rgba(255,255,255,.025) 55%,rgba(255,255,255,.07)),rgba(13,15,20,.38);border-color:rgba(255,255,255,.22)}
.primary-button{background:linear-gradient(135deg,rgba(255,255,255,.96),rgba(225,230,238,.82) 52%,rgba(255,255,255,.92));border-color:rgba(255,255,255,.78);color:#111216;box-shadow:inset 0 1px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(20,25,35,.10),0 8px 30px rgba(0,0,0,.22),0 0 24px rgba(220,230,255,.09)}
.topbar-cta:before,.primary-button:before,.secondary-button:before,.scroll-cue:before,.menu-toggle:before{content:"";position:absolute;z-index:-1;inset:1px;border-radius:inherit;pointer-events:none;background:linear-gradient(125deg,rgba(255,255,255,.24),transparent 32%,transparent 70%,rgba(255,255,255,.08))}
.topbar-cta:hover,.secondary-button:hover,.scroll-cue:hover,.menu-toggle:hover{border-color:rgba(255,255,255,.42);background-color:rgba(255,255,255,.12);box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 10px 34px rgba(0,0,0,.25),0 0 22px rgba(190,210,255,.08);transform:translateY(-1px)}
.primary-button:hover{background:linear-gradient(135deg,#fff,#e8edf5 55%,#fff);border-color:#fff;transform:translateY(-1px);box-shadow:inset 0 1px 0 #fff,0 12px 34px rgba(0,0,0,.26),0 0 28px rgba(220,230,255,.13)}
.feature-card{background:linear-gradient(135deg,rgba(255,255,255,.075),rgba(255,255,255,.018) 52%,rgba(255,255,255,.045)),rgba(12,14,19,.54);border-color:rgba(255,255,255,.19);box-shadow:inset 0 1px 0 rgba(255,255,255,.13),0 12px 45px rgba(0,0,0,.2)}
@media(max-width:760px){.nav{background:linear-gradient(135deg,rgba(255,255,255,.08),rgba(255,255,255,.018)),rgba(8,9,12,.91)}}
@media(prefers-reduced-motion:no-preference){.topbar-cta,.primary-button,.secondary-button,.scroll-cue,.menu-toggle{transition:transform .22s ease,box-shadow .22s ease,border-color .22s ease,background .22s ease}}


/* Layout safety: keep hero content above the background and prevent header collisions */
.hero-content{position:relative;z-index:2}
.feature-cards{z-index:2}
.scroll-cue{z-index:3}
.topbar{z-index:20}
@media (min-width:761px) and (max-width:1100px){
  .topbar{padding-left:3vw;padding-right:3vw}
  .brand{gap:9px;font-size:13px;letter-spacing:.04em}
  .brand-logo{width:40px;height:40px}
  .nav{gap:0;padding:0 7px}
  .nav a{min-width:64px;padding:13px 8px;font-size:12px}
  .topbar-cta{gap:8px;padding:10px 12px;font-size:11px}
  .hero{padding-left:7vw;padding-right:7vw}
  .hero-content{margin-top:24px}
}
@media (min-width:761px) and (max-width:900px){
  .topbar-cta{display:none}
  .nav{left:auto;right:4vw;transform:translateY(-50%)}
  .hero{padding-top:145px}
}


/* Wider laptop breakpoint: reserve room for the brand and floating navigation */
@media (min-width:761px) and (max-width:1250px){
  .topbar{padding-left:3vw;padding-right:3vw}
  .brand{gap:8px;font-size:13px;letter-spacing:.035em}
  .brand-logo{width:38px;height:38px}
  .topbar-cta{display:none}
  .nav{left:auto;right:3vw;transform:translateY(-50%);gap:0;padding:0 8px}
  .nav a{min-width:clamp(62px,7.2vw,88px);padding:13px 8px;font-size:12px}
}
/* Keep the hero copy and cards visible above the artwork at every desktop size */
.hero{position:relative;isolation:isolate}
.hero::before{z-index:0}
.hero::after{z-index:0;pointer-events:none}
.hero-content{position:relative;z-index:2;display:block;visibility:visible;opacity:1;color:#f4f2ed}
.hero-content .eyebrow,.hero-content h1,.hero-content .hero-copy,.hero-content .hero-actions{visibility:visible;opacity:1}
.feature-cards{position:absolute;z-index:2;visibility:visible;opacity:1}
.scroll-cue{z-index:3}
@media(max-width:760px){
  .hero{display:block}
  .hero-content{margin-top:40px}
  .feature-cards{position:relative}
}


/* Final desktop header fix: keep navigation and CTA in one non-overlapping row */
@media (min-width:761px) {
  .topbar {
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:clamp(14px,2vw,30px);
  }
  .nav {
    position:static;
    left:auto;
    top:auto;
    transform:none;
    margin-left:auto;
    flex:0 1 auto;
    gap:0;
    white-space:nowrap;
  }
  .nav a {
    min-width:clamp(58px,6.2vw,92px);
    padding:14px clamp(8px,1vw,16px);
  }
  .topbar-cta {
    flex:0 0 auto;
    margin-left:0;
    white-space:nowrap;
  }
}
@media (min-width:761px) and (max-width:1100px) {
  .topbar { gap:12px; }
  .nav a { min-width:clamp(54px,6vw,68px); padding:12px 7px; font-size:11px; }
  .topbar-cta { display:none; }
}


/* Explicit visibility and placement for the studio homepage */
@media (min-width:761px) {
  .topbar {
    display:grid !important;
    grid-template-columns:minmax(180px,1fr) auto minmax(180px,1fr) !important;
    align-items:center !important;
    gap:16px !important;
  }
  .brand {
    display:inline-flex !important;
    visibility:visible !important;
    opacity:1 !important;
    justify-self:start !important;
    position:relative !important;
    z-index:25 !important;
    color:#f4f2ed !important;
  }
  .brand-logo { display:block !important; visibility:visible !important; opacity:1 !important; }
  .nav {
    position:relative !important;
    inset:auto !important;
    transform:none !important;
    justify-self:center !important;
    margin:0 !important;
    z-index:25 !important;
    display:flex !important;
    visibility:visible !important;
    opacity:1 !important;
    white-space:nowrap !important;
  }
  .topbar-cta {
    justify-self:end !important;
    position:relative !important;
    z-index:25 !important;
    white-space:nowrap !important;
  }
  .hero {
    display:block !important;
    position:relative !important;
    min-height:760px !important;
    height:max(760px,100svh) !important;
    isolation:isolate !important;
  }
  .hero::before,.hero::after {
    position:absolute !important;
    z-index:0 !important;
    pointer-events:none !important;
  }
  .hero-content {
    display:block !important;
    position:absolute !important;
    top:clamp(165px,21vh,235px) !important;
    left:7.7vw !important;
    width:min(650px,55vw) !important;
    max-width:650px !important;
    margin:0 !important;
    z-index:10 !important;
    visibility:visible !important;
    opacity:1 !important;
    color:#f4f2ed !important;
  }
  .hero-content .eyebrow,
  .hero-content h1,
  .hero-content .hero-copy,
  .hero-content .hero-actions,
  .hero-content .hero-actions a {
    display:flex;
    visibility:visible !important;
    opacity:1 !important;
  }
  .hero-content h1 {
    display:block !important;
    color:#f4f2ed !important;
  }
  .hero-content .hero-copy {
    display:block !important;
    color:rgba(245,245,248,.86) !important;
  }
  .hero-content .hero-actions {
    display:flex !important;
    flex-wrap:wrap !important;
    gap:18px !important;
  }
  .feature-cards {
    display:grid !important;
    position:absolute !important;
    left:6.7vw !important;
    right:6.7vw !important;
    bottom:65px !important;
    grid-template-columns:repeat(3,minmax(0,1fr)) !important;
    gap:2.2vw !important;
    margin:0 !important;
    z-index:10 !important;
    visibility:visible !important;
    opacity:1 !important;
  }
  .feature-card {
    display:block !important;
    position:relative !important;
    min-width:0 !important;
    visibility:visible !important;
    opacity:1 !important;
    color:#f4f2ed !important;
  }
  .feature-card h2 { display:block !important; color:#fff !important; }
  .feature-card p { display:block !important; color:rgba(245,245,248,.82) !important; }
}
@media (min-width:761px) and (max-width:1050px) {
  .topbar { grid-template-columns:minmax(145px,1fr) auto !important; }
  .nav { justify-self:end !important; }
  .topbar-cta { display:none !important; }
  .nav a { min-width:58px !important; padding-left:7px !important; padding-right:7px !important; font-size:11px !important; }
  .hero-content { width:min(590px,65vw) !important; }
  .feature-card { padding:18px 18px !important; }
}


/* Lock the page in place: disable user scrolling */
html,
body {
  height: 100%;
  overflow: hidden !important;
  overscroll-behavior: none;
}


/* Full-screen section panels; keep page scrolling locked */
html,
body {
  width:100%;
  height:100%;
  min-height:100%;
  overflow:hidden !important;
}
.site-shell,
.site-shell > main {
  width:100%;
  height:100%;
  min-height:100%;
  overflow:hidden;
}
.site-shell > main > section {
  width:100%;
  height:100svh;
  min-height:100svh;
  max-height:100svh;
  box-sizing:border-box;
  overflow-y:auto;
  overflow-x:hidden;
  overscroll-behavior:contain;
  scroll-snap-align:start;
}
.site-shell > main > .hero {
  height:100svh;
  min-height:100svh;
  max-height:100svh;
  overflow:hidden;
}
.site-shell > main > .about-section,
.site-shell > main > .projects-section,
.site-shell > main > .contact-section {
  display:flex;
  flex-direction:column;
  justify-content:center;
  padding-top:clamp(72px,10vh,130px);
  padding-bottom:clamp(72px,10vh,130px);
}
.site-shell > main > section:not(.hero) {
  scroll-snap-stop:always;
}
.site-shell > main {
  overflow-y:auto;
  overflow-x:hidden;
  scroll-snap-type:y mandatory;
  height:100svh;
}


/* Animated navigation: soft entrance, staggered links, and a sliding underline */
@media (prefers-reduced-motion: no-preference) {
  .topbar {
    animation: header-arrive .85s cubic-bezier(.2,.75,.25,1) both;
  }
  .nav a {
    position: relative;
    transition: color .25s ease, transform .25s ease;
    animation: nav-link-arrive .65s cubic-bezier(.2,.75,.25,1) both;
  }
  .nav a:nth-child(1) { animation-delay: .12s; }
  .nav a:nth-child(2) { animation-delay: .19s; }
  .nav a:nth-child(3) { animation-delay: .26s; }
  .nav a:nth-child(4) { animation-delay: .33s; }
  .nav a:hover {
    color: #fff;
    transform: translateY(-2px);
  }
  .nav a::after {
    content: "";
    position: absolute;
    left: 25%;
    right: 25%;
    bottom: 5px;
    width: auto;
    height: 2px;
    border-radius: 2px;
    background: rgba(255,255,255,.9);
    transform: scaleX(0);
    transform-origin: center;
    transition: transform .28s cubic-bezier(.2,.75,.25,1);
  }
  .nav a:hover::after,
  .nav a.active::after {
    transform: scaleX(1);
  }
  .nav a.active::after {
    left: 30%;
    right: 30%;
    width: auto;
  }
}
@keyframes header-arrive {
  from { opacity: 0; transform: translateY(-18px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes nav-link-arrive {
  from { opacity: 0; transform: translateY(-7px); }
  to { opacity: 1; transform: translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .topbar, .nav a { animation: none !important; }
  .nav a { transition: none !important; }
}


/* One shared underline glides beneath the selected navigation label */
@media (min-width:761px) and (prefers-reduced-motion: no-preference) {
  .nav a::after,
  .nav a.active::after {
    display:none !important;
  }
  .nav::after {
    content:"";
    position:absolute;
    left:0;
    bottom:5px;
    width:var(--underline-width, 34px);
    height:2px;
    border-radius:2px;
    background:rgba(255,255,255,.95);
    transform:translateX(var(--underline-x, 30px));
    transition:transform .48s cubic-bezier(.22,.8,.25,1), width .35s ease;
    box-shadow:0 0 10px rgba(255,255,255,.22);
    pointer-events:none;
  }
}
@media (max-width:760px) {
  .nav::after { display:none; }
}


/* Fluid, spring-like active navigation indicator */
@media (min-width:761px) and (prefers-reduced-motion:no-preference) {
  .nav {
    position:relative;
  }
  .nav::after {
    height:2px;
    border-radius:999px;
    background:#fff;
    box-shadow:0 0 7px rgba(255,255,255,.24),0 0 16px rgba(255,255,255,.16);
    will-change:transform,width;
    transition:
      transform .78s cubic-bezier(.16,1,.3,1),
      width .62s cubic-bezier(.22,1,.36,1);
  }
  .nav a {
    transition:color .3s ease,transform .38s cubic-bezier(.2,.8,.2,1);
  }
  .nav a.active {
    color:#fff;
  }
}


/* Final scroll lock: hide the scrollbar and prevent scrolling anywhere */
html,
body,
.site-shell,
.site-shell > main {
  width:100%;
  height:100%;
  min-height:0;
  overflow:hidden !important;
  overscroll-behavior:none !important;
  scrollbar-width:none;
}
html::-webkit-scrollbar,
body::-webkit-scrollbar,
.site-shell::-webkit-scrollbar,
.site-shell > main::-webkit-scrollbar {
  display:none !important;
  width:0 !important;
  height:0 !important;
}
.site-shell > main > section {
  overflow:hidden !important;
  overscroll-behavior:none !important;
}


/* Full-screen subsite transitions */
.site-shell {
  position:relative;
  width:100%;
  height:100svh;
  min-height:100svh;
  overflow:hidden !important;
}
.site-shell > main {
  position:relative;
  width:100%;
  height:100svh;
  min-height:100svh;
  overflow:hidden !important;
  isolation:isolate;
}
.site-shell > main > section {
  position:absolute !important;
  inset:0;
  width:100%;
  height:100svh !important;
  min-height:100svh !important;
  max-height:100svh !important;
  overflow:hidden !important;
  opacity:0;
  visibility:hidden;
  pointer-events:none;
  transform:translate3d(0,28px,0) scale(.985);
  filter:blur(5px);
  z-index:1;
  transition:
    opacity .72s cubic-bezier(.22,1,.36,1),
    transform .9s cubic-bezier(.16,1,.3,1),
    filter .72s ease,
    visibility 0s linear .9s;
  will-change:opacity,transform,filter;
}
.site-shell > main > section.is-active {
  opacity:1;
  visibility:visible;
  pointer-events:auto;
  transform:translate3d(0,0,0) scale(1);
  filter:blur(0);
  z-index:2;
  transition:
    opacity .72s cubic-bezier(.22,1,.36,1),
    transform .9s cubic-bezier(.16,1,.3,1),
    filter .72s ease,
    visibility 0s;
}
.site-shell > main > .hero {
  height:100svh !important;
  min-height:100svh !important;
  max-height:100svh !important;
}
.site-shell > main > .about-section,
.site-shell > main > .projects-section,
.site-shell > main > .contact-section {
  display:flex;
  flex-direction:column;
  justify-content:center;
  padding-top:clamp(100px,13vh,150px);
  padding-bottom:clamp(50px,8vh,100px);
}
.site-shell > .footer {
  display:none !important;
}
@media (prefers-reduced-motion:reduce) {
  .site-shell > main > section,
  .site-shell > main > section.is-active {
    transition:none !important;
    filter:none !important;
    transform:none !important;
  }
}


/* Remove any leftover snap behavior and make panel changes visibly fluid */
.site-shell > main {
  scroll-snap-type:none !important;
  scroll-behavior:auto !important;
}
.site-shell > main > section {
  scroll-snap-align:none !important;
  scroll-snap-stop:normal !important;
  transition:
    opacity 1s cubic-bezier(.22,1,.36,1),
    transform 1.15s cubic-bezier(.16,1,.3,1),
    filter 1s cubic-bezier(.22,1,.36,1),
    visibility 0s linear 1.15s !important;
}
.site-shell > main > section.is-active {
  transition:
    opacity 1s cubic-bezier(.22,1,.36,1),
    transform 1.15s cubic-bezier(.16,1,.3,1),
    filter 1s cubic-bezier(.22,1,.36,1),
    visibility 0s !important;
}
/* Keep a gentle fade for devices configured to reduce motion */
@media (prefers-reduced-motion:reduce) {
  .site-shell > main > section,
  .site-shell > main > section.is-active {
    transition:opacity .35s ease, visibility 0s linear .35s !important;
    transform:none !important;
    filter:none !important;
  }
  .site-shell > main > section.is-active {
    transition:opacity .35s ease, visibility 0s !important;
  }
}


/* Static hero artwork: use the prepared background image only. */
.hero::before {
  background:
    linear-gradient(90deg,rgba(3,4,7,.78),rgba(3,4,7,.42) 39%,rgba(3,4,7,.04) 78%),
    linear-gradient(0deg,rgba(3,4,7,.32),transparent 38%),
    url("./images/background.png") center center / cover no-repeat !important;
  transform:none !important;
  transition:none !important;
}


/* One continuous space background shared by every full-screen section. */
html,
body {
  background: #050609;
}
body {
  background-image:
    linear-gradient(90deg, rgba(3,4,7,.5), rgba(3,4,7,.2) 45%, transparent 75%),
    linear-gradient(rgba(3,4,7,.48), rgba(3,4,7,.58)),
    url("./images/background.png");
  background-position: center center;
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
}
.site-shell,
.site-shell > main,
.site-shell > main > section {
  background-color: transparent;
}
/* No shading on the tilted sheet: it would show the sheet's edges.
   The body background (which never moves) does the darkening instead. */
.site-shell > main > section {
  background: transparent;
}
.site-shell > main > .hero::before,
.site-shell > main > .hero::after {
  content: none;
}


/* Subtle left-to-right perspective for the page canvas (the "turnable").
   <main> is tilted as one flat sheet; the top bar is outside it and stays put.
   At rest it hinges on the left edge. The mouse (--press-x, --press-y, set in
   site.js) rocks it around its middle so the corner under the cursor sinks. */
:root { --canvas-tilt: 10deg; --canvas-depth: 900px; }
@media (max-width: 760px) {
  :root { --canvas-tilt: 4deg; --canvas-depth: 1800px; }
}
.site-shell > main {
  transform-origin: left center;
  transform:
    perspective(var(--canvas-depth))
    rotateY(var(--canvas-tilt))
    translateX(50%)
    rotateX(var(--press-x, 0deg))
    rotateY(var(--press-y, 0deg))
    translateX(-50%);
}
