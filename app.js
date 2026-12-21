/* MMDJ FUNCT — application pédagogique gratuite.
   Les moteurs de calcul sont chargés depuis des CDN dans index.html. */
(() => {
"use strict";
const $ = id => document.getElementById(id);
const levels = [
 ["6e","Collège"],["5e","Collège"],["4e","Collège"],["3e","Collège"],
 ["Seconde","Lycée"],["Première","Lycée"],["Terminale","Lycée"],
 ["L1","Université · Licence"],["L2","Université · Licence"],["L3","Université · Licence"],
 ["M1","Université · Master"],["M2","Université · Master"],["Doctorat","Recherche"]
];
const courses = [
 {level:"6e",title:"Nombres entiers et décimaux",topic:"Numération",desc:"Lire, comparer, ranger et calculer avec les nombres.",body:"<h3>Objectifs</h3><p>Lire et écrire les nombres entiers et décimaux, les comparer, les ranger et effectuer les quatre opérations.</p><h3>Méthode</h3><p>Aligne les chiffres selon leur rang pour additionner ou soustraire des nombres décimaux. Vérifie toujours l'ordre de grandeur du résultat.</p><h3>Exemple</h3><p>12,5 + 3,75 = 16,25.</p>"},
 {level:"6e",title:"Fractions simples",topic:"Calcul",desc:"Comprendre une fraction et représenter une partie d'un tout.",body:"<h3>Définition</h3><p>Une fraction a/b représente b parts égales dont on prend a parts, avec b non nul.</p><h3>Exemple</h3><p>1/2 = 2/4 : ces fractions représentent la même quantité.</p>"},
 {level:"5e",title:"Proportionnalité",topic:"Organisation des données",desc:"Tableaux, coefficients et pourcentages simples.",body:"<h3>Principe</h3><p>Deux grandeurs sont proportionnelles lorsqu'on passe de l'une à l'autre en multipliant toujours par le même nombre, appelé coefficient de proportionnalité.</p><h3>Exemple</h3><p>Si 1 cahier coûte 500 FCFA, 4 cahiers coûtent 4 × 500 = 2 000 FCFA.</p>"},
 {level:"4e",title:"Nombres relatifs",topic:"Calcul",desc:"Additionner, soustraire et multiplier des nombres relatifs.",body:"<h3>Règles</h3><p>Pour multiplier deux nombres relatifs de même signe, le produit est positif. Pour des signes contraires, il est négatif.</p><h3>Exemple</h3><p>(−3) × 4 = −12 et (−3) × (−4) = 12.</p>"},
 {level:"3e",title:"Équations du premier degré",topic:"Algèbre",desc:"Résoudre une équation en conservant l'égalité.",body:"<h3>Méthode</h3><p>On effectue la même opération aux deux membres afin d'isoler l'inconnue.</p><h3>Exemple</h3><p>2x + 3 = 9, donc 2x = 6, puis x = 3.</p>"},
 {level:"3e",title:"Théorème de Pythagore",topic:"Géométrie",desc:"Calculer une longueur dans un triangle rectangle.",body:"<h3>Théorème</h3><p>Dans un triangle rectangle, le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés.</p><h3>Formule</h3><p>c² = a² + b².</p>"},
 {level:"Seconde",title:"Fonctions et images",topic:"Analyse",desc:"Notion de fonction, image, antécédent et courbe.",body:"<h3>Définition</h3><p>Une fonction associe à chaque élément de son ensemble de définition une unique valeur.</p><h3>Exemple</h3><p>Pour f(x)=2x+1, l'image de 3 est f(3)=7.</p>"},
 {level:"Seconde",title:"Vecteurs et coordonnées",topic:"Géométrie",desc:"Représenter et calculer avec des vecteurs du plan.",body:"<h3>Coordonnées</h3><p>Si A(xA;yA) et B(xB;yB), alors le vecteur AB a pour coordonnées (xB−xA ; yB−yA).</p>"},
 {level:"Première",title:"Dérivation",topic:"Analyse",desc:"Nombre dérivé, tangente et fonction dérivée.",body:"<h3>Idée</h3><p>La dérivée mesure le taux de variation instantané d'une fonction.</p><h3>Règles</h3><p>(xⁿ)' = n xⁿ⁻¹ ; (u+v)'=u'+v'. Ces règles s'appliquent sur les domaines où les fonctions sont dérivables.</p>"},
 {level:"Première",title:"Suites numériques",topic:"Analyse",desc:"Suites arithmétiques, géométriques et récurrence.",body:"<h3>Suite arithmétique</h3><p>Une suite arithmétique vérifie u(n+1)=u(n)+r. Son terme général est u(n)=u(0)+nr.</p>"},
 {level:"Terminale",title:"Limites et continuité",topic:"Analyse",desc:"Étudier le comportement d'une fonction.",body:"<h3>Limite</h3><p>La limite décrit la valeur vers laquelle tend f(x) lorsque x se rapproche d'un point ou tend vers l'infini.</p><h3>Attention</h3><p>Une limite doit être étudiée avec les conditions du domaine et le côté d'approche lorsque nécessaire.</p>"},
 {level:"Terminale",title:"Probabilités",topic:"Probabilités",desc:"Variables aléatoires, loi binomiale et espérance.",body:"<h3>Espérance</h3><p>Pour une variable discrète X, E(X)=Σ xᵢP(X=xᵢ), lorsque la somme est définie.</p>"},
 {level:"L1",title:"Algèbre linéaire : matrices",topic:"Algèbre",desc:"Opérations matricielles et systèmes linéaires.",body:"<h3>Matrice</h3><p>Une matrice est un tableau rectangulaire de scalaires. Le produit matriciel dépend des dimensions : (m×n)(n×p) donne une matrice (m×p).</p>"},
 {level:"L1",title:"Intégration",topic:"Analyse",desc:"Primitives et intégrales définies en une variable.",body:"<h3>Théorème fondamental</h3><p>Si F est une primitive de f sur [a,b], alors ∫ₐᵇ f(x)dx = F(b)−F(a), sous les hypothèses usuelles de régularité.</p>"},
 {level:"L2",title:"Équations différentielles",topic:"Analyse",desc:"Équations différentielles ordinaires du premier ordre.",body:"<h3>Exemple</h3><p>L'équation y'=ay admet les solutions y(x)=Ce^(ax), où C est une constante réelle.</p>"},
 {level:"L2",title:"Probabilités et variables aléatoires",topic:"Probabilités",desc:"Lois usuelles, indépendance et espérance.",body:"<h3>Indépendance</h3><p>Deux événements A et B sont indépendants si P(A∩B)=P(A)P(B).</p>"},
 {level:"L3",title:"Analyse réelle",topic:"Analyse",desc:"Suites, séries, convergence et fonctions continues.",body:"<h3>Convergence</h3><p>Une suite réelle (uₙ) converge vers ℓ si, pour tout ε&gt;0, il existe N tel que n≥N implique |uₙ−ℓ|&lt;ε.</p>"},
 {level:"L3",title:"Algèbre abstraite",topic:"Algèbre",desc:"Groupes, anneaux, corps et morphismes.",body:"<h3>Groupe</h3><p>Un groupe est un ensemble muni d'une loi associative, possédant un élément neutre et dans lequel chaque élément admet un inverse.</p>"},
 {level:"M1",title:"Analyse fonctionnelle",topic:"Analyse",desc:"Espaces normés, espaces de Banach et de Hilbert.",body:"<h3>Cadre</h3><p>Un espace de Banach est un espace vectoriel normé complet. Un espace de Hilbert est un espace préhilbertien complet.</p>"},
 {level:"M1",title:"Optimisation",topic:"Mathématiques appliquées",desc:"Optimisation sous contraintes et multiplicateurs de Lagrange.",body:"<h3>Condition</h3><p>Pour une contrainte régulière g(x)=0, une condition nécessaire d'extremum intérieur est ∇f=λ∇g, sous les hypothèses appropriées.</p>"},
 {level:"M2",title:"Analyse numérique",topic:"Calcul scientifique",desc:"Erreurs, approximation et méthodes numériques.",body:"<h3>Convergence</h3><p>Une méthode numérique doit être étudiée selon sa consistance, sa stabilité et sa convergence, dans le cadre du problème considéré.</p>"},
 {level:"M2",title:"Équations aux dérivées partielles",topic:"Analyse",desc:"Introduction aux EDP et conditions aux limites.",body:"<h3>Exemple</h3><p>L'équation de la chaleur en une dimension s'écrit ∂u/∂t = α ∂²u/∂x², avec α&gt;0.</p>"},
 {level:"Doctorat",title:"Méthodologie de la recherche mathématique",topic:"Recherche",desc:"Définition d'un problème, état de l'art et preuve.",body:"<h3>Démarche</h3><p>Définir précisément les objets, hypothèses et résultats visés ; établir les résultats auxiliaires ; construire une preuve vérifiable ; situer la contribution par rapport à la littérature scientifique.</p><p>Ce module est un guide méthodologique et ne remplace pas l'encadrement doctoral.</p>"},
 {level:"Doctorat",title:"Topologie générale",topic:"Mathématiques fondamentales",desc:"Espaces topologiques, compacité et connexité.",body:"<h3>Définition</h3><p>Une topologie sur un ensemble X est une famille de parties contenant ∅ et X, stable par unions quelconques et intersections finies.</p>"}
];
const exercises = [
 {level:"6e",topic:"Calcul",q:"Calcule : 125 + 275.",a:["400"],solution:"125 + 275 = 400."},
 {level:"5e",topic:"Fractions",q:"Quelle fraction est égale à 1/2 : 2/4, 2/3 ou 3/4 ?",a:["2/4"],solution:"2/4 se simplifie en 1/2 en divisant le numérateur et le dénominateur par 2."},
 {level:"4e",topic:"Nombres relatifs",q:"Calcule : (−5) × 3.",a:["-15","−15"],solution:"Les signes sont différents, le produit est négatif : 5 × 3 = 15, donc −15."},
 {level:"3e",topic:"Équation",q:"Résous : 2x + 4 = 10. Donne x.",a:["3","x=3"],solution:"2x=10−4=6, donc x=6/2=3."},
 {level:"Seconde",topic:"Fonctions",q:"Pour f(x)=3x−2, quelle est l'image de 4 ?",a:["10"],solution:"f(4)=3×4−2=12−2=10."},
 {level:"Première",topic:"Dérivation",q:"Quelle est la dérivée de f(x)=x² ?",a:["2x"],solution:"La règle (xⁿ)'=n xⁿ⁻¹ donne f'(x)=2x."},
 {level:"Terminale",topic:"Équation du second degré",q:"Résous x²−5x+6=0. Donne les deux racines séparées par une virgule.",a:["2,3","3,2","2 et 3","3 et 2"],solution:"x²−5x+6=(x−2)(x−3). Les racines sont 2 et 3."},
 {level:"L1",topic:"Algèbre linéaire",q:"Quel est le déterminant de la matrice [[1,2],[3,4]] ?",a:["-2","−2"],solution:"det(A)=1×4−2×3=4−6=−2."},
 {level:"L2",topic:"Équation différentielle",q:"Une solution générale de y'=2y est de quelle forme ?",a:["ce^(2x)","c*e^(2x)","c exp(2x)"],solution:"En séparant les variables, dy/y=2dx, donc ln|y|=2x+C et y=Ce^(2x)."},
 {level:"L3",topic:"Analyse",q:"La suite uₙ=1/n converge vers quelle limite lorsque n tend vers l'infini ?",a:["0"],solution:"Pour tout ε>0, on peut choisir N>1/ε. Alors n≥N implique 0<1/n<ε. La limite est 0."},
 {level:"M1",topic:"Optimisation",q:"Quel est le gradient de f(x,y)=x²+y² ?",a:["(2x,2y)","2x,2y"],solution:"Le gradient regroupe les dérivées partielles : ∇f=(∂f/∂x,∂f/∂y)=(2x,2y)."},
 {level:"Doctorat",topic:"Topologie",q:"Dans un espace topologique, l'ensemble vide est-il toujours ouvert ?",a:["oui","oui."],solution:"Oui. Par définition des axiomes d'une topologie, l'ensemble vide et l'espace entier appartiennent à la topologie."}
];
const glossary = [
 ["Abscisse","Coordonnée horizontale d'un point dans un repère du plan."],["Antécédent","Valeur x telle que f(x) donne une image déterminée."],["Asymptote","Droite dont une courbe se rapproche dans un certain régime."],["Dérivée","Fonction décrivant le taux de variation instantané lorsque la dérivée existe."],["Équation","Égalité contenant une ou plusieurs inconnues."],["Fonction","Règle qui associe une unique valeur à chaque élément de son domaine."],["Gradient","Vecteur des dérivées partielles premières d'une fonction différentiable."],["Image","Valeur obtenue en appliquant une fonction à un élément de son domaine."],["Intégrale","Notion liée notamment à l'accumulation et à l'aire orientée."],["Limite","Valeur vers laquelle tend une expression dans un processus d'approche."],["Matrice","Tableau rectangulaire de nombres ou d'éléments d'un corps."],["Primitive","Fonction F dont la dérivée est la fonction donnée."],["Vecteur","Objet mathématique caractérisé notamment par une direction, un sens et une norme dans le plan."],["Variance","Mesure de dispersion autour de la moyenne."]
];
let currentExercise=null, exam=null, examTimer=null, installPrompt=null;
function navigate(view){document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+view));document.querySelectorAll("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===view));window.scrollTo({top:0,behavior:"smooth"});}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.view)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.go)));
function populateLevels(){["levelSelect","practiceLevel"].forEach(id=>{const s=$(id);levels.forEach(([name,group])=>{const o=document.createElement("option");o.value=name;o.textContent=name+" — "+group;s.append(o);});});$("levelSelect").value="Terminale";$("practiceLevel").value="3e";$("homeLevels").innerHTML=[["Collège","6e à 3e"],["Lycée","Seconde à Terminale"],["Licence","L1 à L3"],["Master & recherche","M1 au doctorat"]].map(x=>`<div class="level-chip">${x[0]}<small>${x[1]}</small></div>`).join("");}
function renderCourses(){const level=$("levelSelect").value,query=$("courseSearch").value.toLowerCase();const list=courses.filter(c=>c.level===level&&(c.title+" "+c.desc+" "+c.topic).toLowerCase().includes(query));$("courseList").innerHTML=list.length?list.map((c,i)=>`<button class="course-card" data-course="${courses.indexOf(c)}"><span class="tag">${c.topic}</span><b>${c.title}</b><p>${c.desc}</p></button>`).join(""):"<p>Aucun cours trouvé pour cette recherche.";document.querySelectorAll("[data-course]").forEach(b=>b.addEventListener("click",()=>{const c=courses[Number(b.dataset.course)];$("courseDetail").classList.remove("hidden");$("courseDetail").innerHTML=`<span class="tag">${c.level} · ${c.topic}</span><h2 style="margin-top:12px">${c.title}</h2><div class="course-detail-content">${c.body}</div>`;$("courseDetail").scrollIntoView({behavior:"smooth"});}));}
function chooseExercise(){const level=$("practiceLevel").value;const pool=exercises.filter(e=>e.level===level);currentExercise=pool[Math.floor(Math.random()*pool.length)]||exercises[0];$("exerciseTopic").textContent=currentExercise.topic.toUpperCase();$("exerciseQuestion").textContent=currentExercise.q;$("exerciseAnswer").value="";$("exerciseFeedback").className="message hidden";$("exerciseSolution").classList.add("hidden");$("exerciseSolution").textContent="";}
function saveProgress(correct,question){let data=JSON.parse(localStorage.getItem("mmdj-progress")||"[]");data.unshift({correct,question,date:new Date().toLocaleString("fr-FR")});localStorage.setItem("mmdj-progress",JSON.stringify(data.slice(0,50)));renderProgress();}
function checkExercise(){if(!currentExercise)return;const answer=$("exerciseAnswer").value.trim().toLowerCase().replace(/\s/g,"");if(!answer){$("exerciseFeedback").textContent="Saisis une réponse avant de vérifier.";$("exerciseFeedback").className="message error";return;}const correct=currentExercise.a.some(a=>a.toLowerCase().replace(/\s/g,"")===answer);$("exerciseFeedback").textContent=correct?"Bonne réponse ! Continue ainsi.":"Ce n'est pas la réponse attendue. Consulte la correction pour comprendre."; $("exerciseFeedback").className="message "+(correct?"success":"error");saveProgress(correct,currentExercise.q);}
function showSolution(){$("exerciseSolution").textContent=currentExercise?currentExercise.solution:"Choisis un exercice.";$("exerciseSolution").classList.remove("hidden");}
function renderProgress(){const data=JSON.parse(localStorage.getItem("mmdj-progress")||"[]"),correct=data.filter(x=>x.correct).length;$("progressCount").textContent=data.length;$("progressCorrect").textContent=correct;$("progressRate").textContent=(data.length?Math.round(correct/data.length*100):0)+" %";$("progressHistory").innerHTML=data.length?data.slice(0,10).map(x=>`<p>${x.correct?"✓":"○"} ${escapeHtml(x.question)} <small>— ${x.date}</small></p>`).join(""):"Aucune activité enregistrée pour le moment.";}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderGlossary(){const q=$("glossarySearch").value.toLowerCase();$("glossaryList").innerHTML=glossary.filter(x=>x.join(" ").toLowerCase().includes(q)).map(x=>`<article class="glossary-item"><b>${x[0]}</b><p>${x[1]}</p></article>`).join("")||"<p>Aucun terme trouvé.</p>";}
function normalizeMath(s){
 let x=s.trim()
 .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g,c=>"^"+({"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9"}[c]))
 .replace(/√\s*\(/g,"sqrt(").replace(/√\s*([a-zA-Z0-9]+)/g,"sqrt($1)")
 .replace(/×/g,"*").replace(/÷/g,"/").replace(/π/g,"pi").replace(/[−–]/g,"-")
 .replace(/,/g,".");
 x=x.replace(/(\d)\s*([a-zA-Z])/g,"$1*$2")
    .replace(/(\d)\s*\(/g,"$1*(")
    .replace(/\)\s*([a-zA-Z(])/g,")*$1");
 x=x.replace(/xyz|xzy|yxz|yzx|zxy|zyx/g,m=>m.split("").join("*"))
    .replace(/xy|yx|xz|zx|yz|zy/g,m=>m.split("").join("*"));
 return x;
}
function getVars(node){const funcs=["sin","cos","tan","asin","acos","atan","sinh","cosh","tanh","sqrt","abs","log","ln","exp","floor","ceil","round","sign","min","max","pi","e","i"];return [...new Set(node.filter(n=>n.isSymbolNode).map(n=>n.name))].filter(v=>!funcs.includes(v)).sort();}
function evaluateSafe(expr,scope){try{const n=math.evaluate(expr,scope);return typeof n==="number"&&Number.isFinite(n)?n:NaN;}catch{return NaN;}}
function displayMessage(text,type){$("solverMessage").textContent=text;$("solverMessage").className="message "+type;}
function analyzeMath(){const raw=$("mathInput").value;if(!raw.trim()){displayMessage("Écris une expression avant de lancer l'analyse.","error");return;}if(!window.math||!window.nerdamer||!window.Plotly){displayMessage("Les moteurs mathématiques ne sont pas chargés. Vérifie ta connexion Internet et recharge la page.","error");return;}
try{const expr=normalizeMath(raw),parts=expr.split("=");if(parts.length>2||parts.some(p=>!p.trim()))throw Error("Égalité incorrecte.");const equation=parts.length===2,left=math.parse(parts[0]),right=equation?math.parse(parts[1]):null;let vars=[...new Set([...getVars(left),...(right?getVars(right):[])])];if(vars.length>3)throw Error("Cette version graphique accepte jusqu'à trois variables.");const residual=equation?`(${parts[0]})-(${parts[1]})`:expr;math.parse(residual);$("solverResults").classList.remove("hidden");$("resultType").textContent=equation?(vars.length>1?"Équation à plusieurs variables":"Équation à une variable"):(vars.length>1?"Expression à plusieurs variables":vars.length?"Fonction d'une variable":"Expression numérique");$("resultVars").textContent=vars.join(", ")||"Aucune";$("resultNormalized").textContent=residual;displayMessage("Expression syntaxiquement reconnue. Les résultats calculés doivent être interprétés selon leur domaine.","success");if(vars.length===1&&vars[0]==="x")studyFunction(residual,equation);else if(vars.length===2)studyImplicit(residual,vars,equation);else{ $("symbolicPanel").classList.remove("hidden");$("symbolicResults").innerHTML=`<div class="calculation-item"><small>Reconnaissance</small><b>${equation?"Équation":"Expression"} reconnue avec ${vars.length} variable(s).</b></div>`;$("mathGraph").innerHTML=vars.length===3?"Graphique 3D non inclus dans cette édition initiale.":"Une expression constante ne nécessite pas de courbe.";if(window.Plotly)Plotly.purge("mathGraph");$("valueRows").innerHTML="";$("analysisNotes").textContent="La syntaxe est reconnue. L'étude détaillée dépend de la nature de l'objet et des outils mathématiques adaptés.";}}catch(err){$("solverResults").classList.add("hidden");displayMessage("Expression non reconnue : "+(err.message||"vérifie les signes, parenthèses et opérateurs."),"error");}}
let activeStudyExpression=null,activeStudyDerivative=null;
function finiteLimitEstimate(expr,x,side){
 const deltas=[1e-1,1e-2,1e-3,1e-4,1e-5,1e-6];
 const vals=deltas.map(d=>evaluateSafe(expr,{x:x+side*d}));
 const good=vals.filter(Number.isFinite);
 if(!good.length)return "non définie";
 const v=good[good.length-1];
 if(Math.abs(v)>1e8)return side<0?"−∞ probable":"+∞ probable";
 return Number(v.toPrecision(6)).toString();
}
function runIntervalStudy(){
 const expr=activeStudyExpression,d1=activeStudyDerivative;
 if(!expr||!d1)return;
 const a=Number($("studyMin").value),b=Number($("studyMax").value);
 if(!Number.isFinite(a)||!Number.isFinite(b)||a>=b){$("intervalSummary").textContent="Intervalle invalide : le début doit être inférieur à la fin.";return;}
 const span=b-a,steps=Math.min(5000,Math.max(1200,Math.ceil(span*100)));
 const roots=numericRoots(expr,a,b,steps),crit=numericRoots(d1,a,b,steps);
 const cuts=[a,...roots.filter(x=>x>a+1e-6&&x<b-1e-6),...crit.filter(x=>x>a+1e-6&&x<b-1e-6),b]
  .sort((x,y)=>x-y).filter((x,i,arr)=>i===0||Math.abs(x-arr[i-1])>1e-4);
 const rows=[];
 for(let i=0;i<cuts.length-1;i++){
  const lo=cuts[i],hi=cuts[i+1],mid=(lo+hi)/2;
  const y=evaluateSafe(expr,{x:mid}),dy=evaluateSafe(d1,{x:mid});
  const fs=!Number.isFinite(y)?"indéterminé":Math.abs(y)<1e-8?"nul":y>0?"+":"−";
  const ds=!Number.isFinite(dy)?"indéterminé":Math.abs(dy)<1e-8?"nul":dy>0?"+":"−";
  const variation=ds==="+"?"croissante":ds==="−"?"décroissante":ds==="nul"?"stationnaire localement":"non déterminée";
  rows.push(`<tr><td>]${Number(lo.toPrecision(6))} ; ${Number(hi.toPrecision(6))}[</td><td>${fs}</td><td>${ds}</td><td>${variation}</td></tr>`);
 }
 $("intervalRows").innerHTML=rows.join("")||'<tr><td colspan="4">Aucun sous-intervalle calculable.</td></tr>';
 $("intervalSummary").innerHTML=
  `<p><b>Intervalle étudié :</b> [${a} ; ${b}]</p>`+
  `<p><b>Zéros numériques détectés :</b> ${roots.length?roots.join(" ; "):"aucun"}</p>`+
  `<p><b>Points critiques numériques détectés :</b> ${crit.length?crit.join(" ; "):"aucun"}</p>`+
  `<p><b>Limite à droite du début :</b> ${finiteLimitEstimate(expr,a,+1)} · <b>Limite à gauche de la fin :</b> ${finiteLimitEstimate(expr,b,-1)}</p>`+
  `<p>Les signes sont évalués en un point test dans chaque sous-intervalle. Les zéros de tangence, singularités non détectées et racines multiples peuvent manquer.</p>`;
}
function numericRoots(expr,a=-10,b=10,steps=1600){
 const roots=[],h=(b-a)/steps;let px=a,py=evaluateSafe(expr,{x:px});
 for(let i=1;i<=steps;i++){
  const x=a+i*h,y=evaluateSafe(expr,{x});
  if(Number.isFinite(py)&&Number.isFinite(y)){
   if(py===0&&y!==0) roots.push(px);
   else if(y===0&&py!==0) roots.push(x);
   else if(py*y<0){
    let lo=px,hi=x,flo=py;
    for(let k=0;k<45;k++){const mid=(lo+hi)/2,fm=evaluateSafe(expr,{x:mid});if(!Number.isFinite(fm))break;if(flo*fm<=0)hi=mid;else{lo=mid;flo=fm;}}
    roots.push((lo+hi)/2);
   }
  }
  px=x;py=y;
 }
 return [...new Set(roots.map(v=>Number(v.toFixed(5))))];
}
function domainHints(expr){
 const hints=[];
 if(/\/\s*\(?[^/]+/.test(expr)) hints.push("Les dénominateurs doivent être non nuls.");
 if(/sqrt\s*\(/i.test(expr)||/√/.test(expr)) hints.push("Pour une racine carrée réelle, le radicande doit être supérieur ou égal à zéro.");
 if(/(?:log|ln)\s*\(/i.test(expr)) hints.push("L'argument d'un logarithme doit être strictement positif.");
 if(/(?:asin|acos)\s*\(/i.test(expr)) hints.push("Pour asin et acos réels, l'argument doit appartenir à [-1 ; 1].");
 return hints;
}
function studyFunction(expr,equation){
 $("symbolicPanel").classList.remove("hidden");
 let d1="non disponible",d2="non disponible",roots="non déterminées",crit="non déterminés";
 try{d1=nerdamer.diff(expr,"x").toString();d2=nerdamer.diff(d1,"x").toString();}catch{}
 try{roots=nerdamer.solve(expr,"x").toString();}catch{}
 try{crit=nerdamer.solve(d1,"x").toString();}catch{}
 const at0=evaluateSafe(expr,{x:0});
 const numericZero=numericRoots(expr),numericCritical=numericRoots(d1);
 const values=[
  ["Objet",equation?"Résidu de l'équation":"f(x) = "+expr],
  ["Dérivée première","f'(x) = "+d1],["Dérivée seconde","f''(x) = "+d2],
  ["Solutions symboliques",roots],["Points critiques symboliques",crit],
  ["Valeur en x = 0",Number.isFinite(at0)?String(Number(at0.toPrecision(8))):"non définie"],
  ["Zéros numériques sur [-10 ; 10]",numericZero.length?numericZero.join(" ; "):"aucun zéro détecté"],
  ["Points critiques numériques sur [-10 ; 10]",numericCritical.length?numericCritical.join(" ; "):"aucun point critique détecté"]
 ];
 $("symbolicResults").innerHTML=values.map(v=>`<div class="calculation-item"><small>${v[0]}</small><b>${escapeHtml(v[1])}</b></div>`).join("");
 const rows=[];
 for(let x=-5;x<=5;x++){
  const y=evaluateSafe(expr,{x}),dy=evaluateSafe(d1,{x});
  rows.push(`<tr><td>${x}</td><td>${Number.isFinite(y)?Number(y.toPrecision(6)):"non défini"}</td><td>${Number.isFinite(dy)?Number(dy.toPrecision(6)):"non défini"}</td><td>${Number.isFinite(dy)?(Math.abs(dy)<1e-9?"nul":dy>0?"+":"−"):"—"}</td></tr>`);
 }
 $("valueRows").innerHTML=rows.join("");
 const xs=[],ys=[];
 for(let i=0;i<=800;i++){const x=-10+i*.025;xs.push(x);ys.push(evaluateSafe(expr,{x}));}
 Plotly.newPlot("mathGraph",[{x:xs,y:ys,type:"scatter",mode:"lines",name:equation?"résidu":"f(x)",connectgaps:false,line:{color:"#2864bd",width:3}}],{paper_bgcolor:"rgba(0,0,0,0)",plot_bgcolor:"rgba(0,0,0,0)",margin:{t:20,l:45,r:15,b:45},xaxis:{title:"x",zeroline:true,gridcolor:"#8793a322"},yaxis:{title:"f(x)",zeroline:true,gridcolor:"#8793a322"}},{responsive:true,displaylogo:false});
 $("graphCaption").textContent=equation?"La courbe représente le membre gauche moins le membre droit. Ses zéros correspondent aux solutions réelles détectées.":"Courbe numérique sur l'intervalle [-10 ; 10]. Les discontinuités peuvent nécessiter un examen séparé.";
 const hints=domainHints(expr),scanBad=ys.filter(v=>!Number.isFinite(v)).length;
 const trend=numericCritical.length
  ? `<p><b>Repérage numérique :</b> des points où f'(x) s'annule ont été détectés près de ${numericCritical.join(" ; ")}. Leur nature doit être confirmée par l'étude du signe de f'.</p>`
  : "<p><b>Repérage numérique :</b> aucun changement de signe de f' n'a été détecté sur l'intervalle échantillonné. Cela ne prouve pas que la fonction est monotone sur tout son domaine.</p>";
 $("analysisNotes").innerHTML=
  `<p><b>Domaine :</b> ${hints.length?hints.map(escapeHtml).join(" "):"Aucune restriction élémentaire évidente n'a été repérée. Cela ne constitue pas une preuve du domaine."}</p>`+
  `<p><b>Échantillonnage :</b> ${scanBad} valeur(s) non définie(s) ou non réelle(s) repérée(s) sur 801 points entre −10 et 10. Des singularités étroites peuvent échapper à cet échantillonnage.</p>`+
  trend+
  `<p><b>Limites et asymptotes :</b> elles ne sont pas encore démontrées automatiquement. Il faut étudier les bornes du domaine et les points singuliers.</p>`+
  `<p><b>Précision :</b> les dérivées et solutions symboliques dépendent du moteur de calcul. Les racines et points critiques numériques sont des approximations sur l'intervalle indiqué.</p>`;
 activeStudyExpression=expr;activeStudyDerivative=d1;
 $("runIntervalStudy").onclick=runIntervalStudy;
 runIntervalStudy();
}
function studyImplicit(expr,vars,equation){$("symbolicPanel").classList.remove("hidden");$("symbolicResults").innerHTML=`<div class="calculation-item"><small>Objet reconnu</small><b>${equation?"Équation implicite":"Expression à deux variables"}</b></div><div class="calculation-item"><small>Variables</small><b>${vars.join(", ")}</b></div><div class="calculation-item"><small>Expression analysée</small><b>${escapeHtml(expr)}</b></div><div class="calculation-item"><small>Information</small><b>Courbe de niveau zéro</b></div>`;const xname=vars[0],yname=vars[1],z=[];for(let j=0;j<=100;j++){const row=[];for(let i=0;i<=100;i++){const x=-5+i*.1,y=-5+j*.1;row.push(evaluateSafe(expr,{[xname]:x,[yname]:y}));}z.push(row);}Plotly.newPlot("mathGraph",[{z,x:Array.from({length:101},(_,i)=>-5+i*.1),y:Array.from({length:101},(_,i)=>-5+i*.1),type:"contour",contours:{start:0,end:0,size:1},showscale:false,line:{color:"#2864bd",width:2}}],{paper_bgcolor:"rgba(0,0,0,0)",plot_bgcolor:"rgba(0,0,0,0)",margin:{t:20,l:45,r:15,b:45},xaxis:{title:xname},yaxis:{title:yname}},{responsive:true,displaylogo:false});$("valueRows").innerHTML="";$("analysisNotes").textContent="Le graphique représente approximativement l'ensemble des points où l'expression vaut zéro. Il s'agit d'un échantillonnage numérique, pas d'une preuve exhaustive."; }
let examIndex=0,examAnswers=[],examSeconds=600;
function startExam(){clearInterval(examTimer);exam=exercises.slice().sort(()=>Math.random()-.5).slice(0,5);examIndex=0;examAnswers=[];examSeconds=600;$("examResult").classList.add("hidden");$("examArea").classList.remove("hidden");$("examStatus").textContent="Session en cours";$("examPrompt").textContent="Réponds aux cinq questions. Une réponse est enregistrée à chaque étape.";renderExamQuestion();updateTimer();examTimer=setInterval(()=>{examSeconds--;updateTimer();if(examSeconds<=0)finishExam();},1000);}
function updateTimer(){$("examTimer").textContent=String(Math.floor(examSeconds/60)).padStart(2,"0")+":"+String(examSeconds%60).padStart(2,"0");}
function renderExamQuestion(){const q=exam[examIndex];$("examProgress").style.width=(examIndex/exam.length*100)+"%";$("examQuestion").textContent=`Question ${examIndex+1}/${exam.length} — ${q.q}`;$("examOptions").innerHTML="";const correct=q.a[0];const distractors=[...new Set(exercises.filter(e=>e!==q).flatMap(e=>e.a||[]).map(String).filter(a=>a.trim()&&a.trim().toLowerCase()!==correct.trim().toLowerCase()))];for(let i=distractors.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[distractors[i],distractors[j]]=[distractors[j],distractors[i]];}const choices=[correct,...distractors.slice(0,3),"Je ne sais pas"];for(let i=choices.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[choices[i],choices[j]]=[choices[j],choices[i]];}choices.forEach(choice=>{const b=document.createElement("button");b.className="option";b.textContent=choice;b.addEventListener("click",()=>{examAnswers[examIndex]=choice;b.classList.add("selected");[...$("examOptions").children].forEach(x=>x.disabled=true);});$("examOptions").append(b);});$("nextExam").textContent=examIndex===exam.length-1?"Terminer":"Question suivante";}
function nextExam(){if(examAnswers[examIndex]===undefined)examAnswers[examIndex]="";if(examIndex<exam.length-1){examIndex++;renderExamQuestion();}else finishExam();}
function finishExam(){clearInterval(examTimer);const score=exam.reduce((n,q,i)=>n+(q.a.some(a=>a.toLowerCase().replace(/\s/g,"")===String(examAnswers[i]||"").toLowerCase().replace(/\s/g,""))?1:0),0);$("examArea").classList.add("hidden");$("examStatus").textContent="Session terminée";$("examResult").classList.remove("hidden");$("examResult").innerHTML=`<b>Résultat : ${score}/${exam.length}</b><p>${score===5?"Excellent travail !":score>=3?"Bon effort, continue à t'entraîner.":"Revois les notions et réessaie."}</p><p>Cette session est un entraînement indicatif, pas une note officielle.</p>`;exam.forEach((q,i)=>saveProgress(q.a.some(a=>a.toLowerCase().replace(/\s/g,"")===String(examAnswers[i]||"").toLowerCase().replace(/\s/g,"")),q.q));$("examProgress").style.width="100%";}

function showToolResult(id,html){$(id).innerHTML=html;$(id).classList.remove("hidden");}
function symbolicTool(mode){
 const raw=$("symbolicInput").value.trim();if(!raw){showToolResult("symbolicToolResult","Saisis une expression.");return;}
 if(!window.nerdamer){showToolResult("symbolicToolResult","Le moteur symbolique n'est pas chargé. Vérifie la connexion puis recharge.");return;}
 try{const e=normalizeMath(raw);let result="";
  if(mode==="simplify")result=nerdamer(e).expand().toString();
  if(mode==="derivative")result=nerdamer.diff(e,"x").toString();
  if(mode==="integral")result=nerdamer.integrate(e,"x").toString()+" + C";
  if(mode==="solve")result=nerdamer.solve(e,"x").toString();
  showToolResult("symbolicToolResult",`<b>Résultat :</b><p>${escapeHtml(result||"Aucune solution renvoyée")}</p><small>Vérifie les conditions de domaine et interprète la réponse dans le contexte de l'exercice.</small>`);
 }catch(err){showToolResult("symbolicToolResult","Calcul impossible : "+escapeHtml(err.message||"expression non prise en charge"));}
}
function numericalIntegral(){
 try{const e=normalizeMath($("integralExpr").value),a=Number($("integralA").value),b=Number($("integralB").value);if(!e||!Number.isFinite(a)||!Number.isFinite(b)||a===b)throw Error("Expression ou bornes invalides.");
 const n=4000,h=(b-a)/n;let sum=0;for(let i=0;i<=n;i++){const y=evaluateSafe(e,{x:a+i*h});if(!Number.isFinite(y))throw Error("La fonction n'est pas définie partout sur l'échantillonnage.");sum+=(i===0||i===n?1:2)*y;}
 const val=sum*h/2;showToolResult("integralResult",`Approximation par trapèzes : <b>${Number(val.toPrecision(10))}</b><br><small>Intervalle [${a} ; ${b}], 4 000 subdivisions. Erreur non estimée automatiquement.</small>`);
 }catch(err){showToolResult("integralResult",escapeHtml(err.message));}
}
function matrixAnalysis(){try{if(!window.math)throw Error("Math.js non chargé.");const m=math.evaluate($("matrixInput").value);if(!Array.isArray(m)||!m.length||!m.every(r=>Array.isArray(r)&&r.length===m[0].length))throw Error("Entre une matrice rectangulaire, par exemple [[1,2],[3,4]].");let out=`Dimensions : ${m.length} × ${m[0].length}<br>Transposée : ${escapeHtml(math.format(math.transpose(m)))}`;if(m.length===m[0].length){out+=`<br>Déterminant : ${escapeHtml(String(math.det(m)))}`;try{out+=`<br>Inverse : ${escapeHtml(math.format(math.inv(m)))}`;}catch{out+="<br>Inverse : matrice singulière ou non inversible.";}}showToolResult("matrixResult",out);}catch(err){showToolResult("matrixResult","Matrice invalide : "+escapeHtml(err.message));}}
function statisticsAnalysis(){try{const values=$("statsInput").value.trim().split(/[\s,;]+/).filter(Boolean).map(Number);if(values.length<1||values.some(v=>!Number.isFinite(v)))throw Error("Entre uniquement des nombres séparés par des virgules ou espaces.");const s=[...values].sort((a,b)=>a-b),n=s.length,mean=values.reduce((a,b)=>a+b,0)/n,median=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2,variance=values.reduce((a,b)=>a+(b-mean)**2,0)/n,counts=new Map();values.forEach(v=>counts.set(v,(counts.get(v)||0)+1));const max=Math.max(...counts.values()),modes=[...counts].filter(x=>x[1]===max).map(x=>x[0]);showToolResult("statsResult",`Effectif : <b>${n}</b><br>Moyenne : <b>${mean}</b><br>Médiane : <b>${median}</b><br>Minimum / maximum : <b>${s[0]} / ${s[n-1]}</b><br>Étendue : <b>${s[n-1]-s[0]}</b><br>Variance (population) : <b>${variance}</b><br>Écart-type (population) : <b>${Math.sqrt(variance)}</b><br>Mode(s) : <b>${max===1?"aucun mode unique":modes.join(", ")}</b>`);}catch(err){showToolResult("statsResult",escapeHtml(err.message));}}

function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;}
function arithmeticAnalysis(){try{const a=Number($("arithA").value),b=Number($("arithB").value);if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b))throw Error("Entre deux entiers sûrs.");const g=gcd(a,b),l=(a===0||b===0)?0:Math.abs(a/g*b);const prime=n=>{if(n<2)return false;if(n%2===0)return n===2;for(let d=3;d<=Math.sqrt(n);d+=2)if(n%d===0)return false;return true;};showToolResult("arithResult",`PGCD(${a}, ${b}) : <b>${g}</b><br>PPCM(${a}, ${b}) : <b>${l}</b><br>${a} est ${prime(a)?"premier":"non premier"}.<br>${b} est ${prime(b)?"premier":"non premier"}.`);}catch(e){showToolResult("arithResult",escapeHtml(e.message));}}
function geometryAnalysis(){try{const shape=$("geoShape").value,a=Number($("geoA").value),b=Number($("geoB").value),c=Number($("geoC").value);if(!Number.isFinite(a)||a<=0)throw Error("Entre une première dimension strictement positive.");let out="";if(shape==="circle"){out=`Rayon : ${a}<br>Diamètre : ${2*a}<br>Périmètre : ${2*Math.PI*a}<br>Aire : ${Math.PI*a*a}`;}else{if(!Number.isFinite(b)||b<=0)throw Error("Entre une deuxième dimension strictement positive.");if(shape==="rectangle"){out=`Périmètre : ${2*(a+b)}<br>Aire : ${a*b}<br>Diagonale : ${Math.hypot(a,b)}`;}else{if(!Number.isFinite(c)||c<=0||a+b<=c||a+c<=b||b+c<=a)throw Error("Ces trois longueurs ne forment pas un triangle non dégénéré.");const p=a+b+c,semi=p/2,area=Math.sqrt(semi*(semi-a)*(semi-b)*(semi-c));out=`Périmètre : ${p}<br>Aire (formule de Héron) : ${area}<br>Hauteur relative au côté a : ${2*area/a}`;}}showToolResult("geoResult",out);}catch(e){showToolResult("geoResult",escapeHtml(e.message));}}
const unitSets={length:{m:1,km:1000,cm:.01,mm:.001,mi:1609.344,ft:.3048},mass:{kg:1,g:.001,mg:.000001,t:1000,lb:.45359237},time:{s:1,min:60,h:3600,day:86400},temperature:{"°C":"C","°F":"F",K:"K"}};
function fillUnits(){const kind=$("convertKind").value,keys=Object.keys(unitSets[kind]);["convertFrom","convertTo"].forEach(id=>{const el=$(id),old=el.value;el.innerHTML=keys.map(k=>`<option value="${k}">${k}</option>`).join("");if(keys.includes(old))el.value=old;});if(kind==="length"){$("convertFrom").value="m";$ ("convertTo").value="km";}else if(kind==="mass"){$("convertFrom").value="kg";$ ("convertTo").value="g";}else if(kind==="time"){$("convertFrom").value="h";$ ("convertTo").value="min";}else{$("convertFrom").value="°C";$ ("convertTo").value="°F";}}
function convertUnits(){try{const v=Number($("convertValue").value),kind=$("convertKind").value,from=$("convertFrom").value,to=$("convertTo").value;if(!Number.isFinite(v))throw Error("Valeur invalide.");let result;if(kind==="temperature"){const c=from==="°C"?v:from==="°F"?(v-32)*5/9:v-273.15;result=to==="°C"?c:to==="°F"?c*9/5+32:c+273.15;}else result=v*unitSets[kind][from]/unitSets[kind][to];showToolResult("convertResult",`<b>${v} ${from} = ${Number(result.toPrecision(12))} ${to}</b>`);}catch(e){showToolResult("convertResult",escapeHtml(e.message));}}
function factorial(n){let r=1;for(let i=2;i<=n;i++)r*=i;return r;}
function combinatorics(){try{const n=Number($("combN").value),k=Number($("combK").value);if(!Number.isInteger(n)||!Number.isInteger(k)||n<0||k<0||k>n||n>170)throw Error("Il faut 0 ≤ k ≤ n ≤ 170, avec des entiers.");const fact=factorial(n),arr=factorial(n)/factorial(n-k),comb=arr/factorial(k);showToolResult("combResult",`n! = <b>${fact}</b><br>A(${n}, ${k}) = <b>${arr}</b><br>C(${n}, ${k}) = <b>${comb}</b>`);}catch(e){showToolResult("combResult",escapeHtml(e.message));}}


function parseVector(id){const a=$(id).value.split(/[;,\s]+/).filter(Boolean).map(Number);if(![2,3].includes(a.length)||a.some(x=>!Number.isFinite(x)))throw Error("Entre 2 ou 3 coordonnées numériques.");return a;}
function vectorOperations(){try{const u=parseVector("vectorU"),v=parseVector("vectorV");if(u.length!==v.length)throw Error("Les deux vecteurs doivent avoir la même dimension.");const dot=u.reduce((s,x,i)=>s+x*v[i],0),norm=a=>Math.sqrt(a.reduce((s,x)=>s+x*x,0)),cross=u.length===3?[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]:"Non défini en 2D (scalaire orienté : "+(u[0]*v[1]-u[1]*v[0])+")";showToolResult("vectorResult",`u + v = <b>[${u.map((x,i)=>x+v[i]).join(", ")}]</b><br>u − v = <b>[${u.map((x,i)=>x-v[i]).join(", ")}]</b><br>Produit scalaire u·v = <b>${dot}</b><br>‖u‖ = <b>${norm(u)}</b> ; ‖v‖ = <b>${norm(v)}</b><br>Produit vectoriel = <b>${Array.isArray(cross)?"["+cross.join(", ")+"]":cross}</b>`);}catch(e){showToolResult("vectorResult",escapeHtml(e.message));}}
function complexOperations(){try{if(!window.math)throw Error("Math.js indisponible.");const a=math.evaluate($("complexA").value),b=math.evaluate($("complexB").value);if(!math.isComplex(a)||!math.isComplex(b))throw Error("Entre deux nombres complexes valides, avec i pour unité imaginaire.");const fmt=x=>escapeHtml(math.format(x,{precision:10}));showToolResult("complexResult",`z₁ + z₂ = <b>${fmt(math.add(a,b))}</b><br>z₁ − z₂ = <b>${fmt(math.subtract(a,b))}</b><br>z₁ × z₂ = <b>${fmt(math.multiply(a,b))}</b><br>z₁ / z₂ = <b>${fmt(math.divide(a,b))}</b><br>|z₁| = <b>${fmt(math.abs(a))}</b><br>arg(z₁) = <b>${fmt(math.arg(a))} rad</b><br>Conjugué de z₁ = <b>${fmt(math.conj(a))}</b>`);}catch(e){showToolResult("complexResult",escapeHtml(e.message));}}
function partialDerivatives(){try{if(!window.nerdamer)throw Error("Moteur symbolique indisponible.");const e=$("partialExpr").value.trim();if(!e)throw Error("Entre f(x,y).");const dx=nerdamer.diff(e,"x").toString(),dy=nerdamer.diff(e,"y").toString();showToolResult("partialResult",`∂f/∂x = <b>${escapeHtml(dx)}</b><br>∂f/∂y = <b>${escapeHtml(dy)}</b><br>Gradient : <b>( ${escapeHtml(dx)} ; ${escapeHtml(dy)} )</b><br><small>Résultat symbolique fourni par Nerdamer ; vérifie les hypothèses de dérivabilité.</small>`);}catch(e){showToolResult("partialResult",escapeHtml(e.message));}}
function plotSurface(){try{if(!window.math||!window.Plotly)throw Error("Math.js ou Plotly indisponible.");const expr=normalizeMath($("surfaceExpr").value),xmin=Number($("surfaceXMin").value),xmax=Number($("surfaceXMax").value),ymin=Number($("surfaceYMin").value),ymax=Number($("surfaceYMax").value);if(![xmin,xmax,ymin,ymax].every(Number.isFinite)||xmin>=xmax||ymin>=ymax)throw Error("Vérifie les bornes : min doit être inférieur à max.");const n=45,x=Array.from({length:n},(_,i)=>xmin+(xmax-xmin)*i/(n-1)),y=Array.from({length:n},(_,i)=>ymin+(ymax-ymin)*i/(n-1)),z=y.map(yy=>x.map(xx=>evaluateSafe(expr,{x:xx,y:yy})));Plotly.newPlot("surfaceGraph",[{x,y,z,type:"surface",connectgaps:false,colorscale:"Viridis"}],{margin:{t:20,l:0,r:0,b:0},scene:{xaxis:{title:"x"},yaxis:{title:"y"},zaxis:{title:"z"}},paper_bgcolor:"rgba(0,0,0,0)"},{responsive:true,displaylogo:false});showToolResult("surfaceResult","Surface numérique générée. Les zones non définies peuvent apparaître vides ; ce tracé n'est pas une preuve analytique.");}catch(e){showToolResult("surfaceResult",escapeHtml(e.message));}}
async function recognizePhoto(){const file=$("ocrFile").files[0];if(!file){showToolResult("ocrStatus","Choisis d'abord une image.");return;}if(!window.Tesseract){showToolResult("ocrStatus","Le moteur OCR n'est pas chargé. Vérifie la connexion Internet.");return;}const btn=$("ocrRun");btn.disabled=true;try{showToolResult("ocrStatus","Lecture en cours… cela peut prendre un moment.");const result=await Tesseract.recognize(file,"eng",{logger:m=>{if(m.status)$("ocrStatus").textContent=m.status+(m.progress?" — "+Math.round(m.progress*100)+" %":"");}});$("ocrText").value=result.data.text||"Aucun texte détecté.";showToolResult("ocrStatus","Lecture terminée. Relis et corrige les signes avant de calculer : l'OCR mathématique peut se tromper.");}catch(e){showToolResult("ocrStatus","Échec de lecture : "+escapeHtml(e.message));}finally{btn.disabled=false;}}

function downloadJson(filename,data){const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function exportBackup(){try{const payload={app:"MMDJ FUNCT",version:9,exportedAt:new Date().toISOString(),progress:JSON.parse(localStorage.getItem("mmdj-progress")||"[]"),theme:localStorage.getItem("mmdj-theme")||"light"};downloadJson("mmdj-funct-sauvegarde.json",payload);$("backupStatus").textContent="Sauvegarde exportée. Conserve le fichier dans un endroit sûr.";}catch(e){$("backupStatus").textContent="Impossible de créer la sauvegarde : "+e.message;}}
async function importBackup(file){if(!file)return;try{if(file.size>2*1024*1024)throw Error("Le fichier dépasse la taille maximale de 2 Mo.");const data=JSON.parse(await file.text());if(!data||data.app!=="MMDJ FUNCT"||!Array.isArray(data.progress))throw Error("Ce fichier n'est pas une sauvegarde MMDJ FUNCT valide.");if(data.progress.length>5000)throw Error("La sauvegarde contient trop d'entrées.");const clean=data.progress.map(item=>{if(!item||typeof item.correct!=="boolean"||typeof item.question!=="string")throw Error("Format de progression invalide.");return {correct:item.correct,question:item.question.slice(0,500),date:typeof item.date==="string"?item.date:"Date inconnue"};});if(!confirm("Importer cette sauvegarde et remplacer la progression actuelle sur cet appareil ?"))return;localStorage.setItem("mmdj-progress",JSON.stringify(clean.slice(0,50)));if(data.theme==="dark"||data.theme==="light")localStorage.setItem("mmdj-theme",data.theme);themeInit();renderProgress();$("backupStatus").textContent="Sauvegarde importée avec succès.";}catch(e){$("backupStatus").textContent="Import impossible : "+e.message;}finally{$("importBackup").value="";}}

function themeInit(){if(localStorage.getItem("mmdj-theme")==="dark")document.body.classList.add("dark");$("themeBtn").textContent=document.body.classList.contains("dark")?"☀":"☾";}

$("geoCalc").addEventListener("click",geometryAnalysis);$("arithCalc").addEventListener("click",arithmeticAnalysis);$("combCalc").addEventListener("click",combinatorics);$("convertKind").addEventListener("change",fillUnits);$("convertCalc").addEventListener("click",convertUnits);fillUnits();
$("symSimplify").addEventListener("click",()=>symbolicTool("simplify"));$("symDerivative").addEventListener("click",()=>symbolicTool("derivative"));$("symIntegral").addEventListener("click",()=>symbolicTool("integral"));$("symSolve").addEventListener("click",()=>symbolicTool("solve"));$("integralCalc").addEventListener("click",numericalIntegral);$("matrixCalc").addEventListener("click",matrixAnalysis);$("statsCalc").addEventListener("click",statisticsAnalysis);$("vectorCalc").addEventListener("click",vectorOperations);$("complexCalc").addEventListener("click",complexOperations);$("partialCalc").addEventListener("click",partialDerivatives);$("surfaceCalc").addEventListener("click",plotSurface);$("ocrRun").addEventListener("click",recognizePhoto);$("ocrUse").addEventListener("click",()=>{const t=$("ocrText").value.trim();if(t){$("mathInput").value=t;document.querySelector('[data-view="solver"]')?.click();}});$("printWork").addEventListener("click",()=>window.print());
$("themeBtn").addEventListener("click",()=>{document.body.classList.toggle("dark");localStorage.setItem("mmdj-theme",document.body.classList.contains("dark")?"dark":"light");$("themeBtn").textContent=document.body.classList.contains("dark")?"☀":"☾";});
$("analyzeBtn").addEventListener("click",analyzeMath);$("mathInput").addEventListener("keydown",e=>{if(e.key==="Enter")analyzeMath();});document.querySelectorAll("[data-example]").forEach(b=>b.addEventListener("click",()=>{$("mathInput").value=b.dataset.example;analyzeMath();}));
$("levelSelect").addEventListener("change",renderCourses);$("courseSearch").addEventListener("input",renderCourses);$("practiceLevel").addEventListener("change",chooseExercise);$("newExercise").addEventListener("click",chooseExercise);$("checkAnswer").addEventListener("click",checkExercise);$("showSolution").addEventListener("click",showSolution);$("glossarySearch").addEventListener("input",renderGlossary);$("startExam").addEventListener("click",startExam);$("nextExam").addEventListener("click",nextExam);$("resetProgress").addEventListener("click",()=>{if(confirm("Effacer l'historique enregistré sur cet appareil ?")){localStorage.removeItem("mmdj-progress");renderProgress();}});$("exportBackup").addEventListener("click",exportBackup);$("importBackup").addEventListener("change",e=>importBackup(e.target.files[0]));
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("installBtn").classList.remove("hidden");});$("installBtn").addEventListener("click",async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("installBtn").classList.add("hidden");});
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
populateLevels();renderCourses();chooseExercise();renderGlossary();renderProgress();themeInit();
})();
;(()=>{
['https://cdnjs.cloudflare.com/ajax/libs/mathjs/13.2.0/math.min.js', 'https://cdn.jsdelivr.net/npm/nerdamer@1.1.13/nerdamer.core.js', 'https://cdn.jsdelivr.net/npm/nerdamer@1.1.13/Algebra.js', 'https://cdn.jsdelivr.net/npm/nerdamer@1.1.13/Calculus.js', 'https://cdn.jsdelivr.net/npm/nerdamer@1.1.13/Solve.js', 'https://cdn.plot.ly/plotly-2.35.2.min.js', 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js'].forEach(src=>{const s=document.createElement("script");s.src=src;s.async=false;document.body.appendChild(s);});
const T={"Installer":"Install","Mon espace":"My space","Apprendre à son rythme":"Learn at your pace","Tableau de bord":"Dashboard","Laboratoire de calcul":"Math lab","Cours par niveau":"Courses by level","Boîte à outils":"Toolbox","Exercices":"Exercises","Mode examen":"Exam mode","Lexique":"Glossary","Ma progression":"My progress","Accueil":"Home","Calcul":"Solve","Cours":"Courses","Outils":"Tools","Suivi":"Progress","100 % gratuit":"100% free","BIENVENUE SUR TON ESPACE MATHÉMATIQUE":"WELCOME TO YOUR MATH SPACE","Comprendre. Calculer.":"Understand. Calculate.","Progresser.":"Improve.","Des outils, des cours et des exercices adaptés du collège au doctorat.":"Tools, courses and exercises from middle school to PhD.","Ouvrir le laboratoire":"Open the lab","TON ESPACE DE TRAVAIL":"YOUR WORKSPACE","Que souhaites-tu faire ?":"What would you like to do?","Étudier une expression":"Study an expression","Dérivées, racines, valeurs et courbes":"Derivatives, roots, values and curves","Apprendre une notion":"Learn a topic","Parcours du collège à l'université":"Paths from school to university","Faire des exercices":"Practise","Questions et corrections expliquées":"Questions with explained answers","Me préparer aux examens":"Prepare for exams","Entraînement chronométré":"Timed practice","PARCOURS":"PATHS","Du collège au doctorat":"From school to PhD","LABORATOIRE MATHÉMATIQUE":"MATH LAB","Calculer et explorer":"Calculate and explore","Expression, fonction ou équation":"Expression, function or equation","Analyser":"Analyse"};
const R=Object.fromEntries(Object.entries(T).map(([a,b])=>[b,a]));
let lang="fr";try{lang=localStorage.getItem("mmdj-lang")||"fr";}catch{}
const fab=document.createElement("div");fab.className="fab";fab.innerHTML='<button id="langBtn" aria-label="Langue / Language"></button><button id="calcFab" aria-label="Calculer">ƒx</button>';document.body.appendChild(fab);
function apply(){const d=lang==="en"?T:R,w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const k=n.nodeValue.trim();if(Object.hasOwn(d,k))n.nodeValue=n.nodeValue.replace(k,d[k]);}document.documentElement.lang=lang;document.getElementById("langBtn").textContent=lang==="fr"?"EN":"FR";}
document.getElementById("langBtn").onclick=()=>{lang=lang==="fr"?"en":"fr";try{localStorage.setItem("mmdj-lang",lang);}catch{}apply();};
document.getElementById("calcFab").onclick=()=>{document.querySelector('.nav-item[data-view="solver"]').click();document.getElementById("mathInput").focus();};
apply();
})();

;(()=>{
let deg=true,ans=0,mem=0,hist=[];try{hist=JSON.parse(localStorage.getItem("mmdj-calc"))||[];}catch{}
function calc(src){
 const t=src.match(/\d+(\.\d*)?|\.\d+|asin|acos|atan|sin|cos|tan|log|ln|Ans|[-+×÷^()!%π√e]/g)||[];
 if(t.join("")!==src)throw 0;
 let i=0;const rad=x=>deg?x*Math.PI/180:x,inv=x=>deg?x*180/Math.PI:x,zero=x=>Math.abs(x)<1e-12?0:x;
 const F={sin:x=>zero(Math.sin(rad(x))),cos:x=>zero(Math.cos(rad(x))),tan:x=>deg&&Math.abs(x%180)===90?NaN:zero(Math.tan(rad(x))),asin:x=>inv(Math.asin(x)),acos:x=>inv(Math.acos(x)),atan:x=>inv(Math.atan(x)),log:Math.log10,ln:Math.log,"√":Math.sqrt};
 const fact=n=>{if(n<0||n>170||!Number.isInteger(n))return NaN;let r=1;while(n>1)r*=n--;return r;};
 const sum=()=>{let v=term();while(t[i]==="+"||t[i]==="-")v=t[i++]==="+"?v+term():v-term();return v;};
 const term=()=>{let v=unary();for(;;){if(t[i]==="×"){i++;v*=unary();}else if(t[i]==="÷"){i++;v/=unary();}else if(t[i]!==undefined&&!"+-)^!%".includes(t[i]))v*=unary();else return v;}};
 const unary=()=>t[i]==="-"?(i++,-unary()):power();
 const power=()=>{let v=post();if(t[i]==="^"){i++;v=v**unary();}return v;};
 const post=()=>{let v=atom();while(t[i]==="!"||t[i]==="%")v=t[i++]==="!"?fact(v):v/100;return v;};
 const atom=()=>{const k=t[i++];if(k===undefined)throw 0;if(k==="("){const v=sum();if(t[i]===")")i++;else if(i<t.length)throw 0;return v;}if(k==="π")return Math.PI;if(k==="e")return Math.E;if(k==="Ans")return ans;if(F[k])return F[k](atom());const n=Number(k);if(Number.isNaN(n))throw 0;return n;};
 const v=sum();if(i<t.length||!Number.isFinite(v))throw 0;return +v.toPrecision(12);
}
window.mmdjCalc=calc;
const box=document.createElement("div");box.className="sci hidden";
box.innerHTML='<div class="sci-head"><button data-k="DEG">DEG</button><b>MMDJ Calc</b><button data-k="close">✕</button></div><div class="sci-hist"></div><input readonly aria-label="Expression"><output>0</output><div class="sci-keys">'+["MC","MR","M+","AC","⌫","sin(","cos(","tan(","(",")","asin(","acos(","atan(","^","√(","ln(","log(","π","e","!","7","8","9","÷","%","4","5","6","×","Ans","1","2","3","-","x²","0",".","+","="].map(k=>`<button data-k="${k}"${k==="="?' class="eq"':""}>${k.replace("(","")||k}</button>`).join("")+"</div>";
document.body.appendChild(box);
const inp=box.querySelector("input"),out=box.querySelector("output"),h=box.querySelector(".sci-hist");
const draw=()=>h.textContent=hist.slice(-3).join("\n");draw();
box.onclick=e=>{const b=e.target.closest("button");if(!b)return;const k=b.dataset.k;
 if(k==="close")box.classList.add("hidden");
 else if(k==="DEG"){deg=!deg;b.textContent=deg?"DEG":"RAD";}
 else if(k==="AC"){inp.value="";out.textContent="0";}
 else if(k==="⌫")inp.value=inp.value.replace(/(asin\(|acos\(|atan\(|sin\(|cos\(|tan\(|log\(|ln\(|√\(|Ans|.)$/,"");
 else if(k==="MC")mem=0;else if(k==="M+")mem+=ans;else if(k==="MR")inp.value+=mem<0?`(${mem})`:String(mem);
 else if(k==="="){try{ans=calc(inp.value);out.textContent=ans;hist=[...hist,inp.value+" = "+ans].slice(-20);try{localStorage.setItem("mmdj-calc",JSON.stringify(hist));}catch{}draw();}catch{out.textContent="Erreur / Error";}}
 else inp.value+=k==="x²"?"^2":k;
 inp.scrollLeft=inp.scrollWidth;};
const fab=document.getElementById("calcFab");fab.textContent="🧮";fab.onclick=()=>box.classList.toggle("hidden");
})();

