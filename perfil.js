/* ===== Meu perfil: ficha que alimenta todas as IAs do painel ===== */
const PERFIL_K="acs39-perfil";
const PERFIL_PERSONA0="Ana Clara (@anaclarasud): criadora de lifestyle feminino (beleza, cabelo cacheado, make, skincare, autocuidado, autoestima, desenvolvimento pessoal feminino, conselhos para mulheres) e rotina com a Kali, pastor alemão de 10 meses. Voz de amiga íntima, vocabulário gostosa, sem clichê e sem cara de publi. Português do Brasil.";
const PERFIL_NICHOS0="Ela trabalha com: beleza, autocuidado, skincare, maquiagem, cabelo cacheado, perfumaria, autoestima feminina, desenvolvimento pessoal feminino, lifestyle e rotina.";
const PERFIL_RADAR0="lifestyle feminino (beleza, cabelo cacheado, make, skincare, autocuidado, autoestima, desenvolvimento pessoal, conselhos para mulheres e rotina com uma cadela pastor alemão)";
const PERFIL0={conf:false,nome:"Ana Clara",arroba:"@anaclarasud",
quem:"criadora de conteúdo e influenciadora de lifestyle feminino (não se posiciona como UGC)",
nichos:"beleza e maquiagem\nskincare e autocuidado\ncabelo cacheado\nperfumaria e produtos cheirosos\nautoestima e autoconfiança feminina\ndesenvolvimento pessoal e conselhos para mulheres\nlifestyle e rotina",
pilares:"autoestima e vida real 35%, dica salvável 30%, produto integrado/publi com cupom 25%, bastidor 10%",
series:"Goxtosa e Cheirosa (perfumes e produtos cheirosos); Goxtosa e Inteligente (indicações para estudar e se desenvolver); Vida de Goxtosa (vida pessoal e coisas aleatórias); Goxtosa Acorda (conselhos de vida para mulheres)",
quer:"",
evitar:"política, religião, promessa de emagrecimento, suplemento ou procedimento estético",
voz:"amiga ou irmã mais velha: confiante, ousada, acolhedora e com humor; português do Brasil informal, frases curtas, sem aula; usa \"gostosa\" e \"goxtosa\" (marca dela); sem clichê e sem cara de publi",
publico:"mulheres que querem se amar e se cuidar; chama as seguidoras de goxtosas",
producao:"só ela aparece nos vídeos; até 5 horas por semana; gravação simples, em lote",
objetivos:"100 mil seguidores no Instagram, engajamento acima de 3% e vendas pelo cupom ANACLARASUD",
plataformas:"Instagram, TikTok, YouTube, LinkedIn e Threads",
marcas:"toda publi leva selo e #publi; cupom único ANACLARASUD; Story é orgânico e não pode soar como publi; fala como quem usa o produto",
kali:true,kalinota:"Tem a Kali, pastor alemão; citar só quando combinar com o assunto, nunca em tudo.",
man:false,resumoMan:""};
function perfilLer(){try{const r=localStorage.getItem(PERFIL_K);return r?{...PERFIL0,...JSON.parse(r)}:{...PERFIL0}}catch(e){return{...PERFIL0}}}
function perfilLista(t){return String(t||"").split(/[\n;]+/).map(x=>x.trim()).filter(Boolean)}
function perfilFim(t){t=String(t||"").trim();return t&&!/[.!?]$/.test(t)?t+".":t}
function perfilResumo(F,kali){const p=[];
p.push(perfilFim((F.nome||"Ana Clara")+(F.arroba?" ("+F.arroba+")":"")+(F.quem?": "+F.quem:"")));
const n=perfilLista(F.nichos);if(n.length)p.push("Nichos que aborda: "+n.join(", ")+".");
if(F.pilares)p.push("Pilares: "+perfilFim(F.pilares));
if(F.series)p.push("Séries fixas: "+perfilFim(F.series));
if(F.quer)p.push("Temas que quer explorar: "+perfilFim(F.quer));
if(F.evitar)p.push("Evitar: "+perfilFim(F.evitar));
if(F.publico)p.push("Público: "+perfilFim(F.publico));
if(F.voz)p.push("Voz: "+perfilFim(F.voz));
if(F.producao)p.push("Produção: "+perfilFim(F.producao));
if(F.objetivos)p.push("Objetivos: "+perfilFim(F.objetivos));
if(F.plataformas)p.push("Plataformas: "+perfilFim(F.plataformas));
if(F.marcas)p.push("Parcerias: "+perfilFim(F.marcas));
if(kali&&F.kali&&F.kalinota)p.push(perfilFim(F.kalinota));
p.push("Português do Brasil.");return p.join(" ")}
function perfilAplicar(F){try{F=F||perfilLer();
if(!F.conf){PERSONA=PERFIL_PERSONA0;AF_PERS=PERSONA.replace(/ e rotina com a Kali, pastor alemão de 10 meses/,"");return}
const mt=F.man&&String(F.resumoMan||"").trim();
PERSONA=mt?perfilFim(mt):perfilResumo(F,true);
AF_PERS=mt?perfilFim(mt).replace(/ e rotina com a Kali[^.]*\./,"."):perfilResumo(F,false)}catch(e){}}
function perfilInit(){perfilAplicar();window.addEventListener("dbs-pull",e=>{if(e.detail&&e.detail.k===PERFIL_K)perfilAplicar()})}
function perfilNichos(){try{const F=perfilLer();if(!F.conf)return PERFIL_NICHOS0;const n=perfilLista(F.nichos);return n.length?"Ela trabalha com: "+n.join(", ")+".":PERFIL_NICHOS0}catch(e){return PERFIL_NICHOS0}}
function perfilRadar(){try{const F=perfilLer();if(!F.conf)return PERFIL_RADAR0;const n=perfilLista(F.nichos);return n.length?"os nichos dela ("+n.join(", ")+")"+(F.quer?", com foco em: "+F.quer:"")+(F.evitar?", evitando: "+F.evitar:""):PERFIL_RADAR0}catch(e){return PERFIL_RADAR0}}

const PERFIL_CAMPOS=[
["Quem eu sou",[["nome","Nome","i"],["arroba","Perfil principal","i"],["quem","Como eu me apresento","i"]]],
["O que eu falo",[["nichos","Nichos que eu quero abordar (um por linha)","t",5],["pilares","Pilares e proporção","t",2],["series","Séries fixas","t",3],["quer","Temas que eu quero explorar agora","t",2],["evitar","Temas que eu NÃO quero","t",2]]],
["Com quem e como",[["publico","Quem eu quero atrair","t",2],["voz","Minha voz e meus bordões","t",3]]],
["Rotina e metas",[["producao","Como eu produzo (restrições)","t",2],["objetivos","Objetivos","t",2],["plataformas","Onde eu posto","i"],["marcas","Regras de parceria e publi","t",3]]]];
function PerfilTab(){
const [R,setR]=useStore(PERFIL_K,PERFIL0),F={...PERFIL0,...R},[msg,setMsg]=useState("");
const set=(k,v)=>setR(a=>({...PERFIL0,...a,[k]:v}));
useEffect(()=>{perfilAplicar(F)},[R]);
const resumo=F.man?String(F.resumoMan||""):perfilResumo(F,true),n=resumo.length;
const salvar=()=>{setR(a=>({...PERFIL0,...a,conf:true}));setMsg("Pronto. Todas as IAs do painel já usam essa ficha.")};
const voltar=()=>{setR(a=>({...PERFIL0,...a,conf:false}));setMsg("Voltou ao texto original do painel. Seus campos continuam guardados.")};
return html`<div>
<p class="sub">Esta ficha é o que as IAs do painel sabem sobre você: Estúdio, Carrosséis, Radar, CRM, Marketplace e o resto. Mudou de nicho ou de tema? Edite aqui e tudo passa a seguir.</p>
${!F.conf&&html`<div class="card" style=${{borderLeft:"4px solid var(--mc,#B03A6B)"}}><b>Rascunho</b><div class="sub" style=${{margin:"4px 0 8px"}}>Montei com o que o painel já sabia de você. Confira, corrija o que estiver diferente e clique em "Usar essa ficha nas IAs". Enquanto você não clicar, nada muda no painel.</div><button class="btn" onClick=${salvar}>Usar essa ficha nas IAs</button></div>`}
${F.conf&&html`<div class="card"><b>Ficha ativa</b><div class="sub" style=${{margin:"4px 0 0"}}>As IAs estão lendo esta ficha. Cada alteração vale na hora.</div></div>`}
${msg&&html`<div class="ev">${msg}</div>`}
${PERFIL_CAMPOS.map(([tit,cs])=>html`<div class="card" key=${tit} style=${{marginTop:12}}><h3 style=${{marginTop:0}}>${tit}</h3>${cs.map(([k,l,tp,rw])=>html`<div key=${k} style=${{marginTop:10}}><label style=${{display:"block",fontWeight:600,marginBottom:4}}>${l}</label>${tp==="t"?html`<textarea rows=${rw||2} style=${{width:"100%",boxSizing:"border-box"}} value=${F[k]||""} onInput=${e=>set(k,e.target.value)}></textarea>`:html`<input style=${{width:"100%",boxSizing:"border-box"}} value=${F[k]||""} onInput=${e=>set(k,e.target.value)}/>`}</div>`)}</div>`)}
<div class="card" style=${{marginTop:12}}><h3 style=${{marginTop:0}}>Vida pessoal</h3>
<label style=${{display:"flex",gap:8,alignItems:"center"}}><input type="checkbox" checked=${!!F.kali} onChange=${e=>set("kali",e.target.checked)}/> Posso citar a Kali nos textos</label>
<div style=${{marginTop:8}}><label style=${{display:"block",fontWeight:600,marginBottom:4}}>Como citar</label><textarea rows="2" style=${{width:"100%",boxSizing:"border-box"}} value=${F.kalinota||""} onInput=${e=>set("kalinota",e.target.value)}></textarea></div></div>
<div class="card" style=${{marginTop:12}}><h3 style=${{marginTop:0}}>O que as IAs leem</h3>
<div class="sub" style=${{margin:"0 0 8px"}}>Resumo curto montado dos campos acima (${n} caracteres). Ele entra em quase todas as chamadas de IA, então prefira textos enxutos.</div>
${F.man?html`<textarea rows="8" style=${{width:"100%",boxSizing:"border-box"}} value=${F.resumoMan||""} onInput=${e=>set("resumoMan",e.target.value)}></textarea>`:html`<div style=${{whiteSpace:"pre-wrap",fontSize:14,lineHeight:1.5}}>${resumo}</div>`}
${n>1500&&html`<div class="ev" style=${{color:"var(--warn)"}}>Está longo. Textos grandes deixam as IAs mais lentas e gastam mais do seu uso.</div>`}
<div class="acts" style=${{marginTop:10}}><div class="sec">
<button class="btn o" onClick=${()=>{if(!F.man)set("resumoMan",perfilResumo(F,true));set("man",!F.man)}}>${F.man?"Voltar ao resumo automático":"Editar o resumo à mão"}</button>
${F.conf&&html`<button class="btn o" onClick=${voltar}>Voltar ao texto original do painel</button>`}
</div></div></div></div>`}
