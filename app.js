// Starter demo data. Replace/add entries as verified study material is collected.
const resources = [
  {title:"BCA · Semester 3 · Mathematics",course:"BCA",semester:"Semester 3",subject:"Mathematics",type:"PYQ",year:"Sample entry",file:"",description:"Add verified previous-year paper PDF here."},
  {title:"B.Com · Semester 1 · Business Communication",course:"B.Com",semester:"Semester 1",subject:"Business Communication",type:"Notes",year:"Sample entry",file:"",description:"Add student-reviewed notes PDF here."},
  {title:"B.Sc · Semester 2 · Physics",course:"B.Sc",semester:"Semester 2",subject:"Physics",type:"Syllabus",year:"Sample entry",file:"",description:"Add the applicable official syllabus PDF here."},
  {title:"BA · Semester 1 · Political Science",course:"BA",semester:"Semester 1",subject:"Political Science",type:"Solved Paper",year:"Sample entry",file:"",description:"Add a solved paper with answer verification."},
  {title:"BBA · Semester 3 · Principles of Management",course:"BBA",semester:"Semester 3",subject:"Principles of Management",type:"PYQ",year:"Sample entry",file:"",description:"Add verified previous-year paper PDF here."},
  {title:"BCA · Semester 3 · Differential Calculus",course:"BCA",semester:"Semester 3",subject:"Differential Calculus",type:"Notes",year:"Sample entry",file:"",description:"Add topic-wise notes and worked examples."}
];
const $ = id => document.getElementById(id);
const unique = key => [...new Set(resources.map(r=>r[key]))].sort();
function fillSelect(id, values) { const el=$(id); values.forEach(v=>{const o=document.createElement("option");o.value=v;o.textContent=v;el.appendChild(o);}); }
fillSelect("courseFilter",unique("course")); fillSelect("semesterFilter",unique("semester"));
fillSelect("aiCourse",unique("course")); fillSelect("aiSemester",unique("semester"));
function render(){
  const q=$("searchInput").value.trim().toLowerCase(), c=$("courseFilter").value,s=$("semesterFilter").value,t=$("typeFilter").value;
  const found=resources.filter(r=>(!c||r.course===c)&&(!s||r.semester===s)&&(!t||r.type===t)&&(!q||[r.title,r.subject,r.course,r.semester,r.type].join(" ").toLowerCase().includes(q)));
  $("resultCount").textContent=`${found.length} resource${found.length===1?"":"s"}`;
  $("emptyState").hidden=found.length!==0;
  $("resourceGrid").innerHTML=found.map(r=>`<article class="resource-card"><div class="card-top"><span class="file-icon">▤</span><span class="type-tag">${escapeHtml(r.type)}</span></div><h4>${escapeHtml(r.title)}</h4><p>${escapeHtml(r.description)}</p><div class="card-bottom"><span>${escapeHtml(r.year)} · ${escapeHtml(r.semester)}</span>${r.file?`<a href="${escapeAttr(r.file)}" target="_blank" rel="noopener">Open PDF ↗</a>`:`<span>Coming soon</span>`}</div></article>`).join("");
}
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function escapeAttr(v){return escapeHtml(v);}
["searchInput","courseFilter","semesterFilter","typeFilter"].forEach(id=>$(id).addEventListener(id==="searchInput"?"input":"change",render));
$("prepButton").addEventListener("click",()=>{$("aiMessage").textContent="This demo is ready for the AI workflow, but generation is not connected yet. Next step: add a private backend, document extraction and a free-quota AI provider. Never put an API key in app.js.";});
$("year").textContent=new Date().getFullYear(); render();
