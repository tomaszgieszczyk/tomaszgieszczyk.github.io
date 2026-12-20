import {writeFileSync,mkdirSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {copy,galleries} from "../site-content.js";
const root=fileURLToPath(new URL("../",import.meta.url));
const esc=s=>s.replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;");
const t=k=>`<span data-i18n="${k}">${esc(copy[k][0])}</span>`;
const p=k=>`<p>${t(k)}</p>`;
const label=k=>`<div class="section-label"><span class="rule"></span>${t(k)}</div>`;
const aria=k=>`data-i18n-aria="${k}" aria-label="${esc(copy[k][0])}"`;
const tech=ns=>`<ul class="tech" ${aria("caseStack")}>${ns.map(n=>`<li>${n}</li>`).join("")}</ul>`;
const linkedIn="https://www.linkedin.com/in/tomasz-gieszczyk-5902597a/";
const pdfRepo="https://github.com/tomaszgieszczyk/pdf-to-summary";
const backend=pdfRepo+"/blob/c7c560c6f1b2220d1f2f41d77db2f8faa7d308de/backend/";
const testUrl=backend+"agent_integration_test.go#L132-L162";
const checkUrl=backend+"http.go#L303-L341";
const external=(href,key,cls="text-link")=>`<a class="${cls}" href="${href}" target="_blank" rel="noopener">${t(key)} <span aria-hidden="true">↗</span></a>`;
const head=(r,page)=>`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" data-i18n-content="${page}Description" content="${esc(copy[page+"Description"][0])}">
<meta name="theme-color" content="#f6f7f2">
<link rel="icon" type="image/svg+xml" href="${r}assets/monogram.svg">
<title data-i18n="${page}Title">${esc(copy[page+"Title"][0])}</title>
<link rel="stylesheet" href="${r}portfolio.css?v=appsec-2">
<script defer src="${r}pdf-content.js?v=appsec-2"></script>
<script defer src="${r}site-content.js?v=appsec-2"></script>
<script defer src="${r}portfolio.js?v=appsec-2"></script>
</head><body data-root="${r}" id="top">
<a class="skip" href="#main">${t("skip")}</a><div class="wrap">
<header>
<a class="identity" href="${r}index.html"><span class="monogram">T<span>.</span>G<span>.</span></span>${t("brand")}</a>
<nav ${aria("nav")}>${["work","about","contact"].map(k=>`<a href="${r}index.html#${k}">${t(k)}</a>`).join("")}<a class="github" href="https://github.com/tomaszgieszczyk">GitHub</a></nav>
<div class="language-switch" role="group" ${aria("language")}><span aria-hidden="true">◎</span><button type="button" data-language="en" lang="en" aria-pressed="true">EN</button><button type="button" data-language="pl" lang="pl" aria-pressed="false">PL</button></div>
</header>`;
const thumbs=(group,ids,r)=>`<div class="gallery-thumbnails" role="group" data-i18n-aria="gallery" aria-label="Project screenshots">${ids.map(i=>{const s=galleries[group].images[i];return `<button type="button" data-gallery="${group}" data-image="${i}" aria-haspopup="dialog"><img src="${r}assets/screenshots/${s.file}" alt="${esc(copy[s.caption][0])}" data-i18n-alt="${s.caption}" width="${s.width}" height="${s.height}" loading="lazy">${t(s.label)}</button>`;}).join("")}</div>`;
const figure=(i,r,group="freight")=>{const s=galleries[group].images[i];return `<figure class="case-screen"><button class="screen-button" type="button" data-gallery="${group}" data-image="${i}" aria-haspopup="dialog"><img src="${r}assets/screenshots/${s.file}" alt="${esc(copy[s.caption][0])}" data-i18n-alt="${s.caption}" width="${s.width}" height="${s.height}" loading="lazy"></button><figcaption>${t(s.caption)}<span aria-hidden="true">↗</span></figcaption></figure>`;};
const footer=()=>`<footer><span>T.G. · ${t("brand")}</span><a href="#top" ${aria("top")}>↑</a></footer></div><dialog id="screenshot-dialog" aria-labelledby="gallery-title"><div class="lightbox-header"><h2 id="gallery-title"></h2><button type="button" id="gallery-close" data-i18n-aria="close" aria-label="Close gallery">×</button></div><figure><img id="screenshot-image" alt=""><figcaption id="screenshot-caption" aria-live="polite"></figcaption></figure><div class="lightbox-footer"><button type="button" id="gallery-previous" data-i18n-aria="previous" aria-label="Previous screenshot">←</button><span id="gallery-position" aria-live="polite"></span><button type="button" id="gallery-next" data-i18n-aria="next" aria-label="Next screenshot">→</button></div><p class="gallery-note">${t("imageNote")}</p></dialog></body></html>`;
const contact=()=>`<section id="contact" class="about contact"><div>${label("contact")}<h2>${t("connect")}</h2></div><div>${p("contactBody")}${external(linkedIn,"linkedin","cta")}</div></section>`;
const pdfPath="./projects/pdf-to-summary/";
const freightPath="./projects/freight-exchange/";
const slides=[["pdf",0,pdfPath],["freight",0,freightPath]].map(([group,id,href],index)=>{
  const {title,images}=galleries[group];
  const image=images[id];
  return `<article class="project-slide" aria-label="${title}"${index ? " hidden" : ""}>
    <a class="showcase-stage" href="${href}"><img src="./assets/screenshots/${image.file}" width="${image.width}" height="${image.height}" alt="${esc(copy[image.caption][0])}" data-i18n-alt="${image.caption}"></a>
    <div class="showcase-copy"><h2>${title}</h2>${p(group+"Tag")}</div>
    <div class="showcase-action"><a href="${href}">${t("projectDetails")} <span aria-hidden="true">↗</span></a></div>
  </article>`;
}).join("");
const index=head("./","home")+`<main id="main">
<section class="intro">
  <div class="hello">
    <p class="kicker"><span class="rule"></span>${t("kicker")}</p>
    <h1 lang="en">Senior Security Engineer<span aria-hidden="true">.</span></h1>
    <p class="intro-text">${t("intro")}</p>
    <div class="hero-actions"><a class="cta" href="${pdfPath}#approvals">${t("explore")} <span aria-hidden="true">→</span></a>${external(linkedIn,"linkedin")}</div>
  </div>
  <section class="project-showcase" ${aria("selected")} data-i18n-role="carousel" aria-roledescription="${copy.carousel[0]}">
    <div class="showcase-bar"><span class="stack-symbol" aria-hidden="true">▱</span>${t("selected")}</div>
    <div class="project-slides" aria-live="polite">${slides}</div>
    <div class="showcase-controls" hidden>
      <button type="button" data-project-step="-1" ${aria("previousProject")}>←</button>
      <span id="project-position" aria-live="polite"></span>
      <button type="button" data-project-step="1" ${aria("nextProject")}>→</button>
    </div>
  </section>
</section>
<section id="work" class="work">${label("selectedWork")}
  <article id="pdf-to-summary" class="project-grid">
    <div class="project-title"><span class="project-number">${t("pdfNumber")}</span><h2>PDF to Summary</h2></div>
    <div class="description">
      <h3 class="lead">${t("pdfLead")}</h3>${p("pdfIntro")}${p("pdfAgent")}
      <div class="project-links">${external(testUrl,"testLink")}${external(pdfRepo,"github")}</div>
      <p class="scope-note">${t("localDemo")}</p>
      <details><summary>${t("inside")}</summary><dl>${["pdfThreads","pdfEvidence","pdfReading"].map(k=>`<div><dt>${t(k)}</dt><dd>${t(k+"Body")}</dd></div>`).join("")}</dl>${external(pdfRepo+"/blob/main/README.md","readDetails")}</details>
    </div>
    <div class="project-media">
      ${thumbs("pdf",[0,1,2],"./")}${tech(["Go","Gemini","Redis","React","SSE","Docker Compose"])}
      <a class="cta" href="${pdfPath}">${t("projectDetails")} ↗</a>
    </div>
  </article>
  <article id="freight-exchange" class="project-grid">
    <div class="project-title"><span class="project-number">${t("freightNumber")}</span><h2>Freight Exchange</h2><p class="private-badge">● ${t("private")}</p></div>
    <div class="description">
      <h3 class="lead">${t("freightLead")}</h3>${p("freightIntro")}${p("freightFollow")}
      <a class="text-link" href="${freightPath}#persistent-tasks">${t("reviewOffers")} ↗</a>
      <div class="feature-links">${[["ask","✧","ask-ai"],["routes","↗","route-planning"],["bidding","⇄","bidding"],["tasks","◷","persistent-tasks"]].map(([k,icon,id])=>`<a href="${freightPath}#${id}"><span aria-hidden="true">${icon}</span>${t(k)}<span aria-hidden="true">↗</span></a>`).join("")}</div>
    </div>
    <div class="project-media">
      ${thumbs("freight",[1,2,3],"./")}${tech(["Rust","React","TypeScript","PostgreSQL / PostGIS","Gemini","OSRM","Docker"])}
      <a class="cta" href="${freightPath}">${t("projectDetails")} ↗</a>
    </div>
  </article>
</section>
<section id="about" class="about"><div>${label("about")}<h2>${t("aboutTitle")}</h2></div><div>${p("aboutOne")}${p("aboutTwo")}${p("aboutThree")}</div></section>${contact()}</main>`+footer();
writeFileSync(root+"index.html",index);
const r="../../";
const detail=head(r,"freight")+`<main id="main"><section class="case-hero"><a class="back-link" href="../../index.html#freight-exchange">${t("back")}</a><p class="kicker">${t("caseKicker")}</p><p class="case-product">Freight Exchange</p><h1>${t("caseTitle")}</h1><p class="case-intro">${t("caseIntro")}</p><div class="hero-actions"><a class="cta" href="#workflow">${t("viewScreens")} ↓</a><span class="private-badge">● ${t("private")}</span><a class="text-link" href="#persistent-tasks">${t("reviewOffers")} ↓</a><a class="text-link" href="#demo">${t("demoCta")}</a></div><div class="case-facts"><div><span>${t("caseScope")}</span><strong>${t("caseScopeBody")}</strong></div><div><span>${t("caseStack")}</span><strong>Rust · React · PostGIS · Gemini</strong></div><div><span>${t("caseAccess")}</span><strong>${t("caseAccessBody")}</strong></div></div></section>${figure(0,r)}
<section id="workflow" class="case-problem"><h2>${t("problemTitle")}</h2>${p("problemBody")}<ol class="workflow">${[1,2,3,4].map(n=>`<li><span class="step-number">0${n}</span><h3>${t("flow"+n)}</h3>${p("flow"+n+"Body")}</li>`).join("")}</ol></section>
<nav class="case-nav" ${aria("caseNav")}>${[["ask","ask-ai"],["routes","route-planning"],["bidding","bidding"],["tasks","persistent-tasks"],["engineering","engineering"]].map(([k,id])=>`<a href="#${id}">${t(k)}</a>`).join("")}</nav>
${[["ask-ai","ask","askTitle","askBody","askDetail",1],["route-planning","routes","routeTitle","routeBody","routeDetail",2],["bidding","bidding","bidTitle","bidBody","bidDetail",null],["persistent-tasks","tasks","taskTitle","taskBody","taskDetail",3],["operations","dashboard","opsTitle","opsBody",null,4]].map(([id,k,title,body,more,img],i)=>`<section id="${id}" class="case-feature ${i%2?"reverse":""} ${img===null?"text-feature":""}"><div class="case-copy">${label(k)}<h2>${t(title)}</h2>${p(body)}${more?`<p class="feature-detail">${t(more)}</p>`:""}</div>${img===null?`<div class="scenario-card"><span class="scenario-symbol" aria-hidden="true">⇄</span><h3>${t("bidding")}</h3>${[2,3,4].map((n,i)=>`<div class="scenario-line"><span>0${i+1}</span>${t("flow"+n)}</div>`).join("")}</div>`:figure(img,r)}</section>`).join("")}
<section id="engineering" class="engineering">${label("engineering")}<h2>${t("engineeringTitle")}</h2><div class="engineering-grid">${[["hex","◇"],["durable","◷"],["shared","▦"],["verified","✓"]].map(([k,icon])=>`<article><span aria-hidden="true">${icon}</span><h3>${t(k)}</h3>${p(k+"Body")}</article>`).join("")}</div>${tech(["Rust / Axum","React / TypeScript","PostgreSQL / PostGIS","Gemini function calling","OSRM / MapLibre","Docker Compose"])}</section><aside class="project-note">${t("privateNote")}</aside><section id="demo" class="about contact"><div>${label("contact")}<h2>${t("demoTitle")}</h2></div><div>${p("demoBody")}${external(linkedIn,"demoCta","cta")}</div></section></main>`+footer();
mkdirSync(root+"projects/freight-exchange",{recursive:true});writeFileSync(root+"projects/freight-exchange/index.html",detail);
const approvals=`<section id="approvals" aria-labelledby="approval-heading">
  <div class="section-label"><span class="rule"></span>PDF to Summary</div>
  <h2 id="approval-heading">${t("approvalTitle")}</h2>
  <div class="approval-grid">
    <ol class="approval-steps">${["draft","review","check"].map((key,i)=>`<li><span class="step-number" aria-hidden="true">0${i+1}</span><div><h3>${t(key+"Title")}</h3>${p(key+"Body")}</div></li>`).join("")}</ol>
    <div class="conflict">
      <span class="status" lang="en">HTTP 409 · Conflict</span>
      <h3>${t("conflictTitle")}</h3>${p("conflictBody")}
      <div class="project-links">${external(testUrl,"testLink")}${external(checkUrl,"checkLink")}</div>
    </div>
  </div>
  <p class="scope-note">${t("localDemo")}</p>
</section>`;
const pdf=head(r,"pdf")+`<main id="main">
<section class="case-hero">
  <a class="back-link" href="../../index.html#pdf-to-summary">${t("back")}</a>
  <p class="kicker">${t("caseKicker")}</p>
  <h1>${t("pdfCaseTitle")}</h1>
  <p class="case-intro">${t("pdfCaseIntro")}</p>
  <div class="hero-actions"><a class="cta" href="#approvals">${t("explore")} ↓</a>${external(pdfRepo,"github")}</div>
  <div class="case-facts">
    <div><span>${t("pdfScope")}</span><strong>${t("pdfScopeBody")}</strong></div>
    <div><span>${t("caseStack")}</span><strong>Go · React · Redis · Gemini</strong></div>
    <div><span>${t("caseAccess")}</span><strong>${t("pdfAccess")}</strong></div>
  </div>
</section>
${approvals}
<section id="workflow" class="case-problem"><h2>${t("pdfProblem")}</h2>${p("pdfProblemBody")}<ol class="workflow">${[1,2,3,4].map(n=>`<li><span class="step-number">0${n}</span><h3>${t("pdfFlow"+n)}</h3>${p("pdfFlow"+n+"Body")}</li>`).join("")}</ol></section>
<nav class="case-nav" ${aria("caseNav")}>${[["approvalTitle","approvals"],["pdfAi","ask-ai"],["pdfSummary","reading"],["pdfSkills","skills"],["pdfConversations","conversations"],["engineering","engineering"]].map(([k,id])=>`<a href="#${id}">${t(k)}</a>`).join("")}</nav>
${[["ask-ai","pdfAi","pdfAskTitle","pdfAskBody","pdfAskDetail",0],["reading","pdfSummary","pdfReadTitle","pdfReadingBody","pdfEvidenceBody",1],["skills","pdfSkills","pdfSkillTitle","pdfSkillBody","pdfSkillDetail",2]].map(([id,k,title,body,more,img],i)=>`<section id="${id}" class="case-feature ${i%2?"reverse":""}"><div class="case-copy">${label(k)}<h2>${t(title)}</h2>${p(body)}<p class="feature-detail">${t(more)}</p></div>${figure(img,r,"pdf")}</section>`).join("")}
<section id="conversations" class="case-feature text-feature"><div class="case-copy">${label("pdfConversations")}<h2>${t("pdfChatTitle")}</h2>${p("pdfChatDetail")}</div><div class="scenario-card"><span class="scenario-symbol" aria-hidden="true">↔</span><h3>${t("pdfThreads")}</h3>${["pdfFlow3","pdfFlow4","pdfSkills"].map((k,i)=>`<div class="scenario-line"><span>0${i+1}</span>${t(k)}</div>`).join("")}</div></section>
<section id="engineering" class="engineering">${label("engineering")}<h2>${t("pdfEngTitle")}</h2><div class="engineering-grid">${[["pdfCore","◇"],["pdfJobs","◷"],["pdfEvents","⇄"],["pdfTests","✓"]].map(([k,icon])=>`<article><span aria-hidden="true">${icon}</span><h3>${t(k)}</h3>${p(k+"Body")}</article>`).join("")}</div>${tech(["Go","React / Vite","Redis Streams","Gemini function calling","Poppler","SSE / WebSocket","Docker Compose"])}</section><aside class="project-note">${t("pdfLimit")}</aside><section class="about contact"><div>${label("github")}<h2>${t("pdfSource")}</h2></div><div>${p("pdfSourceBody")}<a class="cta" href="${pdfRepo}" target="_blank" rel="noopener">${t("github")} ↗</a></div></section>${contact()}</main>`+footer();
mkdirSync(root+"projects/pdf-to-summary",{recursive:true});writeFileSync(root+"projects/pdf-to-summary/index.html",pdf);
console.log("Built English HTML with EN/PL translation hooks for all three pages.");
