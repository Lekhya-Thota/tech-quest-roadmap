import { useState, useEffect, useRef } from "react";

// ─── DATA ─────────────────────────────────────────────────────────────────────
const CATEGORIES = [
  { id:1,  emoji:"🤖", color:"#a855f7", bg:"#2d1b69", track:"#7c3aed", title:"AI & Machine Learning",
    sublevels:[
      {id:"1a",title:"Core Concepts",nodes:["AI","Machine Learning","Deep Learning","Neural Networks","NLP","Computer Vision"]},
      {id:"1b",title:"Models & Systems",nodes:["LLMs","Transformers","Embeddings","Vector DBs","RAG","Fine-tuning"]},
      {id:"1c",title:"Tools & Companies",nodes:["OpenAI","Anthropic","ChatGPT","Claude","LLaMA","Gemini","Mistral","Cohere"]},
      {id:"1d",title:"AI Dev Tools",nodes:["Cursor","Windsurf","Replit AI","GitHub Copilot"]},
    ]},
  { id:2,  emoji:"☁️", color:"#38bdf8", bg:"#0c2a4a", track:"#0284c7", title:"Cloud & Infrastructure",
    sublevels:[
      {id:"2a",title:"Platforms",nodes:["AWS","Azure","Google Cloud"]},
      {id:"2b",title:"Concepts",nodes:["Cloud Computing","Serverless","VMs","Containers","CDN","Load Balancer","Autoscaling"]},
      {id:"2c",title:"Tools",nodes:["Vercel","Netlify","Firebase","Supabase","Cloudflare"]},
    ]},
  { id:3,  emoji:"💻", color:"#f472b6", bg:"#4a1942", track:"#db2777", title:"Programming Languages",
    sublevels:[
      {id:"3a",title:"Languages",nodes:["Python","Java","Kotlin","JavaScript","TypeScript","C#"]},
    ]},
  { id:4,  emoji:"🌐", color:"#34d399", bg:"#064e3b", track:"#059669", title:"Web Development",
    sublevels:[
      {id:"4a",title:"Frontend Basics",nodes:["HTML","CSS"]},
      {id:"4b",title:"Frameworks",nodes:["React","Next.js","Tailwind CSS","Node.js","Django","Spring Boot"]},
      {id:"4c",title:"Concepts",nodes:["API","REST API","GraphQL","Auth","Cookies","Sessions"]},
    ]},
  { id:5,  emoji:"⚙️", color:"#fb923c", bg:"#431407", track:"#ea580c", title:"DevOps & Systems",
    sublevels:[
      {id:"5a",title:"Tools & Concepts",nodes:["Docker","Kubernetes","Grafana","CI/CD","IaC","Microservices","Monolith"]},
    ]},
  { id:6,  emoji:"🗄️", color:"#e879f9", bg:"#4a044e", track:"#c026d3", title:"Databases & Data",
    sublevels:[
      {id:"6a",title:"Technologies",nodes:["MySQL","MongoDB","PostgreSQL","SQL","NoSQL","Data Warehouse","Data Lake","ETL"]},
    ]},
  { id:7,  emoji:"📊", color:"#fbbf24", bg:"#451a03", track:"#d97706", title:"Data Science",
    sublevels:[
      {id:"7a",title:"Libraries",nodes:["Pandas","NumPy","TensorFlow","PyTorch","Matplotlib","Seaborn","Data Analysis","Big Data","Data Mining"]},
    ]},
  { id:8,  emoji:"🔐", color:"#f87171", bg:"#450a0a", track:"#dc2626", title:"Cyber Security",
    sublevels:[
      {id:"8a",title:"Core Security",nodes:["Encryption","Hashing","Firewalls","Ethical Hacking","Phishing","Zero Trust","OAuth"]},
    ]},
  { id:9,  emoji:"⛓️", color:"#818cf8", bg:"#1e1b4b", track:"#6366f1", title:"Blockchain & Web3",
    sublevels:[
      {id:"9a",title:"Core",nodes:["Blockchain","Web3","Smart Contracts","DeFi","NFTs","DAO"]},
      {id:"9b",title:"Cryptos",nodes:["Bitcoin","Ethereum","Avalanche"]},
      {id:"9c",title:"Advanced",nodes:["Layer 1","Layer 2","Gas Fees","Wallets","ZK Proof","zkVerify","Rollups","Cross-chain"]},
    ]},
  { id:10, emoji:"🎨", color:"#e879f9", bg:"#4a044e", track:"#a21caf", title:"UI/UX & Design",
    sublevels:[
      {id:"10a",title:"Design Skills",nodes:["UI","UX","Figma","Canva","Wireframes","Prototypes"]},
    ]},
  { id:11, emoji:"🛠️", color:"#22d3ee", bg:"#083344", track:"#0891b2", title:"Developer Tools",
    sublevels:[
      {id:"11a",title:"Essentials",nodes:["Git","GitHub","VS Code","Android Studio","Linux","PowerShell","YAML"]},
    ]},
  { id:12, emoji:"📱", color:"#4ade80", bg:"#052e16", track:"#16a34a", title:"App & Product",
    sublevels:[
      {id:"12a",title:"Development",nodes:["Android Dev","iOS Dev","Product Management"]},
    ]},
  { id:13, emoji:"🚀", color:"#60a5fa", bg:"#1e3a5f", track:"#2563eb", title:"Emerging Tech",
    sublevels:[
      {id:"13a",title:"Future Tech",nodes:["AR","VR","Metaverse","Digital Twins","Edge Computing","Quantum Computing"]},
    ]},
  { id:14, emoji:"⚡", color:"#facc15", bg:"#422006", track:"#ca8a04", title:"Startup & Niche",
    sublevels:[
      {id:"14a",title:"Emerging Tools",nodes:["Lovable","Cursor","Windsurf","Antigravity","Turboquant"]},
    ]},
];

const TOTAL_NODES = CATEGORIES.reduce((s,c)=>s+c.sublevels.reduce((s2,sl)=>s2+sl.nodes.length,0),0);

// Winding path x positions (like Candy Crush zigzag)
const PATH_X = [50, 70, 80, 60, 40, 30, 45, 70, 75, 55, 35, 40, 65, 70];

// ─── STAR COMPONENT ───────────────────────────────────────────────────────────
function Stars({ count, size=16 }) {
  return (
    <div style={{display:"flex",gap:"2px",justifyContent:"center"}}>
      {[0,1,2].map(i=>(
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={i<count?"#fbbf24":"rgba(255,255,255,0.15)"}>
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
        </svg>
      ))}
    </div>
  );
}

// ─── FLOATING PARTICLES ───────────────────────────────────────────────────────
function Particle({ x, y, symbol, delay, duration }) {
  return (
    <div style={{
      position:"absolute", left:`${x}%`, top:`${y}px`,
      fontSize:"14px", opacity:0.35, pointerEvents:"none",
      animation:`floatUp ${duration}s ease-in-out ${delay}s infinite`,
    }}>
      {symbol}
    </div>
  );
}

// ─── NODE PILL ────────────────────────────────────────────────────────────────
function NodePill({ label, nodeKey, color, mastered, onToggle, delay }) {
  const [vis, setVis] = useState(false);
  useEffect(()=>{const t=setTimeout(()=>setVis(true),delay);return()=>clearTimeout(t);},[delay]);
  return (
    <button onClick={()=>onToggle(nodeKey)} style={{
      opacity: vis?1:0,
      transform: vis?"translateY(0) scale(1)":"translateY(10px) scale(0.9)",
      transition:"opacity 0.3s ease, transform 0.3s ease, box-shadow 0.2s ease, background 0.2s ease",
      background: mastered ? `${color}` : "rgba(255,255,255,0.07)",
      border: mastered ? `2px solid ${color}` : "2px solid rgba(255,255,255,0.15)",
      borderRadius:"999px",
      padding:"6px 14px",
      fontSize:"12px",
      fontFamily:"'Nunito','Inter',sans-serif",
      fontWeight:700,
      color: mastered ? "#000" : "rgba(255,255,255,0.85)",
      cursor:"pointer",
      display:"flex", alignItems:"center", gap:"5px",
      whiteSpace:"nowrap",
      boxShadow: mastered ? `0 4px 14px ${color}80, 0 0 0 3px ${color}30` : "0 2px 6px rgba(0,0,0,0.4)",
    }}>
      {mastered ? "✓" : "○"} {label}
    </button>
  );
}

// ─── SUBLEVEL ROW ─────────────────────────────────────────────────────────────
function SublevelRow({ sublevel, color, mastered, onToggle }) {
  const [open, setOpen] = useState(false);
  const done = sublevel.nodes.filter(n=>mastered[`${sublevel.id}::${n}`]).length;
  const total = sublevel.nodes.length;
  const allDone = done===total;
  return (
    <div style={{marginBottom:"8px"}}>
      <button onClick={()=>setOpen(o=>!o)} style={{
        width:"100%", background: open?`${color}20`:"rgba(255,255,255,0.05)",
        border:`2px solid ${open?color:"rgba(255,255,255,0.1)"}`,
        borderRadius:"16px", padding:"10px 14px",
        display:"flex", alignItems:"center", gap:"8px",
        cursor:"pointer", color:"#fff", fontSize:"13px", fontWeight:700,
        fontFamily:"'Nunito','Inter',sans-serif",
        transition:"all 0.2s ease",
        boxShadow: open?`0 4px 20px ${color}40`:"none",
      }}>
        <span style={{fontSize:"16px"}}>{allDone?"🌟":"🔓"}</span>
        <span style={{flex:1,textAlign:"left"}}>{sublevel.title}</span>
        <span style={{
          background:`${color}30`, color, borderRadius:"999px",
          padding:"2px 10px", fontSize:"11px", fontWeight:800,
        }}>{done}/{total}</span>
        <span style={{
          transform:open?"rotate(180deg)":"rotate(0deg)",
          transition:"transform 0.25s ease", fontSize:"12px",
          color:"rgba(255,255,255,0.5)"
        }}>▼</span>
      </button>
      <div style={{
        maxHeight:open?"600px":"0", overflow:"hidden",
        transition:"max-height 0.5s cubic-bezier(0.4,0,0.2,1)",
      }}>
        <div style={{
          display:"flex", flexWrap:"wrap", gap:"7px",
          padding:"12px 8px 4px 12px",
        }}>
          {sublevel.nodes.map((node,i)=>{
            const k=`${sublevel.id}::${node}`;
            return <NodePill key={k} label={node} nodeKey={k} color={color}
              mastered={mastered[k]} onToggle={onToggle} delay={open?i*40:0}/>;
          })}
        </div>
      </div>
    </div>
  );
}

// ─── LEVEL NODE ───────────────────────────────────────────────────────────────
function LevelNode({ cat, index, expanded, onToggle, mastered, onNodeToggle, isMobile }) {
  const [bounce, setBounce] = useState(false);
  const totalNodes = cat.sublevels.reduce((s,sl)=>s+sl.nodes.length,0);
  const masteredCount = cat.sublevels.reduce((s,sl)=>s+sl.nodes.filter(n=>mastered[`${sl.id}::${n}`]).length,0);
  const stars = masteredCount===0?0:masteredCount<totalNodes*0.5?1:masteredCount<totalNodes?2:3;
  const pct = totalNodes>0?Math.round(masteredCount/totalNodes*100):0;
  const xPct = PATH_X[index];

  const handleClick = () => {
    setBounce(true);
    setTimeout(()=>setBounce(false),400);
    onToggle();
  };

  return (
    <div style={{
      display:"flex", flexDirection:"column", alignItems:"center",
      width:"100%", position:"relative",
      marginBottom: expanded ? "0" : "8px",
    }}>
      {/* Winding track dot connector */}
      {index > 0 && (
        <div style={{
          position:"absolute",
          top: "-36px",
          left:`${xPct}%`,
          transform:"translateX(-50%)",
          width:"6px", height:"6px", borderRadius:"50%",
          background: cat.color, opacity:0.4,
        }}/>
      )}

      {/* The level button row */}
      <div style={{
        width:"100%",
        display:"flex",
        flexDirection:"column",
        alignItems:"center",
        paddingLeft: isMobile?0:`${xPct - 10}%`,
        paddingRight: isMobile?0:`${90 - xPct}%`,
        transition:"padding 0.3s ease",
      }}>
        {/* Stars above */}
        <div style={{marginBottom:"4px"}}>
          <Stars count={stars}/>
        </div>

        {/* Main circular button */}
        <button onClick={handleClick} style={{
          width:"80px", height:"80px",
          borderRadius:"50%",
          background: stars===3
            ? `radial-gradient(circle at 35% 35%, #fff8, ${cat.color} 60%)`
            : expanded
            ? `radial-gradient(circle at 35% 35%, ${cat.color}dd, ${cat.bg})`
            : `radial-gradient(circle at 35% 35%, ${cat.color}88, ${cat.bg})`,
          border: `5px solid ${stars===3?"#fbbf24":cat.color}`,
          boxShadow: expanded
            ? `0 0 0 6px ${cat.color}40, 0 0 40px ${cat.color}80, 0 8px 24px rgba(0,0,0,0.6)`
            : `0 0 0 3px ${cat.color}30, 0 6px 20px rgba(0,0,0,0.5)`,
          cursor:"pointer",
          display:"flex", flexDirection:"column",
          alignItems:"center", justifyContent:"center",
          transform: bounce?"scale(1.18) rotate(-5deg)":"scale(1)",
          transition:"all 0.25s cubic-bezier(0.34,1.56,0.64,1)",
          position:"relative",
          flexShrink:0,
        }}>
          <span style={{fontSize:"28px",lineHeight:1}}>{cat.emoji}</span>
          <span style={{
            fontSize:"14px", fontWeight:900, color:"#fff",
            fontFamily:"'Nunito','Inter',sans-serif",
            textShadow:"0 1px 4px rgba(0,0,0,0.8)",
          }}>{cat.id}</span>
          {/* Completion checkmark */}
          {stars===3 && (
            <div style={{
              position:"absolute",top:-4,right:-4,
              width:"22px",height:"22px",borderRadius:"50%",
              background:"#fbbf24",
              display:"flex",alignItems:"center",justifyContent:"center",
              fontSize:"12px",fontWeight:900,color:"#000",
              border:"2px solid #fff",
              boxShadow:"0 2px 8px rgba(251,191,36,0.8)",
            }}>✓</div>
          )}
          {/* Progress ring */}
          <svg style={{position:"absolute",top:"-7px",left:"-7px",pointerEvents:"none"}} width="94" height="94">
            <circle cx="47" cy="47" r="42" fill="none" stroke={cat.color} strokeWidth="3"
              strokeDasharray={`${(pct/100)*263.9} 263.9`}
              strokeLinecap="round" strokeDashoffset="66"
              style={{transition:"stroke-dasharray 0.6s ease",opacity:0.6}}/>
          </svg>
        </button>

        {/* Category title badge */}
        <div style={{
          marginTop:"8px",
          background:`${cat.bg}ee`,
          border:`2px solid ${cat.color}60`,
          borderRadius:"16px",
          padding:"5px 14px",
          fontSize:"11px", fontWeight:800,
          fontFamily:"'Nunito','Inter',sans-serif",
          color:cat.color,
          textAlign:"center",
          maxWidth:"160px",
          letterSpacing:"0.02em",
          boxShadow:`0 4px 12px ${cat.color}30`,
          whiteSpace:"nowrap",
          overflow:"hidden",
          textOverflow:"ellipsis",
        }}>
          {cat.title}
        </div>

        {/* Expanded panel */}
        <div style={{
          width: isMobile?"calc(100vw - 32px)":"420px",
          maxHeight: expanded?"2000px":"0",
          overflow:"hidden",
          transition:"max-height 0.7s cubic-bezier(0.4,0,0.2,1)",
          marginTop: expanded?"12px":0,
        }}>
          <div style={{
            background:`linear-gradient(135deg, ${cat.bg}f0, rgba(10,10,20,0.95))`,
            border:`2px solid ${cat.color}50`,
            borderRadius:"24px",
            padding:"18px",
            boxShadow:`0 8px 40px ${cat.color}30, 0 0 0 1px ${cat.color}20`,
            backdropFilter:"blur(20px)",
          }}>
            {/* Panel header */}
            <div style={{
              display:"flex",alignItems:"center",gap:"10px",
              marginBottom:"14px",
              paddingBottom:"12px",
              borderBottom:`1px solid ${cat.color}30`,
            }}>
              <span style={{fontSize:"28px"}}>{cat.emoji}</span>
              <div>
                <div style={{fontSize:"15px",fontWeight:900,color:"#fff",fontFamily:"'Nunito',sans-serif"}}>{cat.title}</div>
                <div style={{fontSize:"11px",color:cat.color,fontFamily:"'Nunito',sans-serif",fontWeight:700}}>
                  {masteredCount}/{totalNodes} mastered • {pct}%
                </div>
              </div>
              <div style={{marginLeft:"auto"}}>
                <Stars count={stars} size={18}/>
              </div>
            </div>
            {/* Progress bar */}
            <div style={{
              height:"8px",background:"rgba(255,255,255,0.08)",
              borderRadius:"999px",overflow:"hidden",marginBottom:"14px",
            }}>
              <div style={{
                height:"100%",width:`${pct}%`,
                background:`linear-gradient(to right, ${cat.track}, ${cat.color})`,
                borderRadius:"999px",
                transition:"width 0.5s ease",
                boxShadow:pct>0?`0 0 10px ${cat.color}`:undefined,
              }}/>
            </div>
            {/* Sublevels */}
            {cat.sublevels.map(sl=>(
              <SublevelRow key={sl.id} sublevel={sl} color={cat.color}
                mastered={mastered} onToggle={onNodeToggle}/>
            ))}
          </div>
        </div>
      </div>

      {/* Track connector line going down */}
      {!expanded && (
        <div style={{
          width:"6px",height:"44px",
          background:`repeating-linear-gradient(to bottom, ${cat.color} 0px, ${cat.color} 6px, transparent 6px, transparent 12px)`,
          marginTop:"4px",
          borderRadius:"3px",
          opacity:0.5,
        }}/>
      )}
    </div>
  );
}

// ─── HEADER ───────────────────────────────────────────────────────────────────
function Header({ masteredCount, expandedCount }) {
  const pct = Math.round(masteredCount/TOTAL_NODES*100);
  return (
    <div style={{
      position:"sticky",top:0,zIndex:200,
      background:"rgba(8,8,16,0.96)",
      backdropFilter:"blur(20px)",
      borderBottom:"2px solid rgba(168,85,247,0.25)",
      padding:"10px 16px",
    }}>
      <div style={{display:"flex",alignItems:"center",gap:"12px",flexWrap:"wrap"}}>
        {/* Logo */}
        <div style={{
          display:"flex",alignItems:"center",gap:"8px",
          background:"linear-gradient(135deg,#1e0a3c,#0c1a3c)",
          border:"2px solid #a855f7",
          borderRadius:"14px",
          padding:"6px 12px",
          boxShadow:"0 4px 20px #a855f740",
        }}>
          <span style={{fontSize:"20px"}}>🎮</span>
          <div>
            <div style={{
              fontSize:"13px",fontWeight:900,letterSpacing:"0.1em",
              fontFamily:"'Nunito',sans-serif",
              background:"linear-gradient(135deg,#a855f7,#38bdf8)",
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
            }}>TECH QUEST</div>
            <div style={{fontSize:"9px",color:"rgba(255,255,255,0.4)",letterSpacing:"0.15em",fontFamily:"'Nunito',sans-serif"}}>ROADMAP</div>
          </div>
        </div>

        {/* Lives / coins style chips */}
        <div style={{display:"flex",gap:"8px",alignItems:"center",flex:1,flexWrap:"wrap"}}>
          <Chip emoji="❤️" label="Full" value={5} color="#f87171"/>
          <Chip emoji="💎" label="Nodes" value={`${masteredCount}`} color="#38bdf8"/>
          <Chip emoji="🏆" label="Levels" value={`${expandedCount}/14`} color="#fbbf24"/>
        </div>

        {/* XP bar */}
        <div style={{display:"flex",alignItems:"center",gap:"8px",minWidth:"140px"}}>
          <span style={{fontSize:"11px",color:"rgba(255,255,255,0.5)",fontFamily:"'Nunito',sans-serif",fontWeight:700}}>XP</span>
          <div style={{flex:1,height:"12px",background:"rgba(255,255,255,0.08)",borderRadius:"999px",overflow:"hidden",border:"1px solid rgba(255,255,255,0.1)"}}>
            <div style={{
              height:"100%",width:`${pct}%`,
              background:"linear-gradient(to right,#a855f7,#38bdf8,#34d399)",
              borderRadius:"999px",
              transition:"width 0.6s ease",
              boxShadow:pct>0?"0 0 8px #a855f7":"none",
            }}/>
          </div>
          <span style={{fontSize:"11px",color:"#a855f7",fontFamily:"'Nunito',sans-serif",fontWeight:800,minWidth:"32px"}}>{pct}%</span>
        </div>
      </div>
    </div>
  );
}

function Chip({emoji,label,value,color}) {
  return (
    <div style={{
      display:"flex",alignItems:"center",gap:"5px",
      background:"rgba(255,255,255,0.05)",
      border:`1px solid ${color}40`,
      borderRadius:"12px",padding:"4px 10px",
    }}>
      <span style={{fontSize:"14px"}}>{emoji}</span>
      <div style={{fontFamily:"'Nunito',sans-serif"}}>
        <div style={{fontSize:"9px",color:"rgba(255,255,255,0.35)",letterSpacing:"0.1em"}}>{label.toUpperCase()}</div>
        <div style={{fontSize:"13px",fontWeight:900,color}}>{value}</div>
      </div>
    </div>
  );
}

// ─── MASCOT ───────────────────────────────────────────────────────────────────
function Mascot({ x }) {
  return (
    <div style={{
      position:"absolute",
      left:`${x}%`,
      transform:"translateX(-50%)",
      animation:"mascotBounce 2s ease-in-out infinite",
      pointerEvents:"none",
      zIndex:10,
      filter:"drop-shadow(0 4px 12px rgba(168,85,247,0.6))",
    }}>
      <div style={{
        fontSize:"36px",
        textShadow:"0 0 20px rgba(168,85,247,0.8)",
      }}>🤖</div>
      <div style={{
        width:"8px",height:"8px",borderRadius:"50%",
        background:"rgba(168,85,247,0.4)",
        margin:"2px auto 0",
        animation:"shadowPulse 2s ease-in-out infinite",
      }}/>
    </div>
  );
}

// ─── BACKGROUND ───────────────────────────────────────────────────────────────
function Background() {
  const symbols = ["⚡","🔮","💠","🔷","✦","◈","⬡","∞","λ","{}","</>","#","@","01","/*"];
  const particles = Array.from({length:22},(_,i)=>({
    x: Math.random()*90+5,
    y: Math.random()*3000,
    symbol: symbols[i%symbols.length],
    delay: Math.random()*8,
    duration: 6+Math.random()*8,
    opacity: 0.08+Math.random()*0.15,
    size: 10+Math.random()*10,
  }));
  return (
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0,overflow:"hidden"}}>
      {/* Grid background */}
      <div style={{
        position:"absolute",inset:0,
        backgroundImage:`
          linear-gradient(rgba(168,85,247,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(168,85,247,0.04) 1px, transparent 1px)
        `,
        backgroundSize:"48px 48px",
      }}/>
      {/* Radial glow blobs */}
      <div style={{position:"absolute",top:"10%",left:"20%",width:"400px",height:"400px",borderRadius:"50%",background:"radial-gradient(circle,rgba(168,85,247,0.06) 0%,transparent 70%)"}}/>
      <div style={{position:"absolute",top:"40%",right:"10%",width:"300px",height:"300px",borderRadius:"50%",background:"radial-gradient(circle,rgba(56,189,248,0.05) 0%,transparent 70%)"}}/>
      <div style={{position:"absolute",top:"70%",left:"15%",width:"350px",height:"350px",borderRadius:"50%",background:"radial-gradient(circle,rgba(52,211,153,0.05) 0%,transparent 70%)"}}/>
      {/* Floating symbols */}
      {particles.map((p,i)=>(
        <div key={i} style={{
          position:"absolute",
          left:`${p.x}%`,top:`${p.y}px`,
          fontSize:`${p.size}px`,
          opacity:p.opacity,
          color:"#a855f7",
          animation:`floatUp ${p.duration}s ease-in-out ${p.delay}s infinite`,
          fontFamily:"monospace",
        }}>{p.symbol}</div>
      ))}
    </div>
  );
}

// ─── TRACK RIBBON ─────────────────────────────────────────────────────────────
function TrackRibbon({ categories, expanded }) {
  // Draw a winding SVG path behind all the nodes
  const pts = categories.map((_,i)=>({
    x: PATH_X[i],
    y: 80 + i*180 + (expanded[categories[i].id]?200:0),
  }));
  return null; // decorative only, handled by dashed connectors on nodes
}

// ─── WORLD MAP SECTION ────────────────────────────────────────────────────────
function WorldBanner({ index }) {
  const worlds = [
    {at:0, label:"🌍 World 1: Intelligence", color:"#a855f7"},
    {at:4, label:"🌍 World 2: Systems", color:"#38bdf8"},
    {at:8, label:"🌍 World 3: Data Universe", color:"#34d399"},
    {at:11, label:"🌍 World 4: Frontier", color:"#fbbf24"},
  ];
  const w = worlds.find(w=>w.at===index);
  if(!w) return null;
  return (
    <div style={{
      margin:"8px auto 16px",
      maxWidth:"320px",
      textAlign:"center",
      background:`linear-gradient(135deg,${w.color}15,transparent)`,
      border:`1px solid ${w.color}40`,
      borderRadius:"999px",
      padding:"8px 24px",
      fontSize:"13px",fontWeight:800,
      fontFamily:"'Nunito',sans-serif",
      color:w.color,
      letterSpacing:"0.05em",
      boxShadow:`0 4px 20px ${w.color}20`,
    }}>{w.label}</div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [expanded, setExpanded] = useState({});
  const [mastered, setMastered] = useState({});
  const [isMobile, setIsMobile] = useState(false);

  useEffect(()=>{
    const check=()=>setIsMobile(window.innerWidth<640);
    check();
    window.addEventListener("resize",check);
    return ()=>window.removeEventListener("resize",check);
  },[]);

  const masteredCount = Object.values(mastered).filter(Boolean).length;
  const expandedCount = Object.values(expanded).filter(Boolean).length;
  const toggleNode = k => setMastered(p=>({...p,[k]:!p[k]}));
  const toggleCat = id => setExpanded(p=>({...p,[id]:!p[id]}));

  // Find current "active" category (last expanded)
  const activeCatIndex = CATEGORIES.reduce((idx,cat,i)=>expanded[cat.id]?i:idx,-1);
  const activePct = activeCatIndex>=0 ? PATH_X[activeCatIndex] : 50;

  return (
    <div style={{
      minHeight:"100vh",
      background:"#080810",
      fontFamily:"'Nunito','Inter',sans-serif",
      overflowX:"hidden",
      position:"relative",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&family=JetBrains+Mono:wght@600&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        button{outline:none;-webkit-tap-highlight-color:transparent}
        button:focus-visible{outline:2px solid rgba(168,85,247,0.7);outline-offset:2px}
        ::-webkit-scrollbar{width:6px}
        ::-webkit-scrollbar-track{background:#080810}
        ::-webkit-scrollbar-thumb{background:rgba(168,85,247,0.3);border-radius:3px}
        @keyframes floatUp{
          0%{transform:translateY(0) rotate(0deg);opacity:inherit}
          50%{transform:translateY(-30px) rotate(10deg);opacity:0.06}
          100%{transform:translateY(0) rotate(0deg);opacity:inherit}
        }
        @keyframes mascotBounce{
          0%,100%{transform:translateX(-50%) translateY(0) scale(1)}
          50%{transform:translateX(-50%) translateY(-12px) scale(1.1)}
        }
        @keyframes shadowPulse{
          0%,100%{transform:scaleX(1);opacity:0.4}
          50%{transform:scaleX(0.5);opacity:0.15}
        }
        @keyframes sparkle{
          0%,100%{transform:scale(1) rotate(0deg);opacity:1}
          50%{transform:scale(1.3) rotate(180deg);opacity:0.7}
        }
        @keyframes pulse{
          0%,100%{box-shadow:0 0 0 0 rgba(168,85,247,0.5)}
          50%{box-shadow:0 0 0 12px rgba(168,85,247,0)}
        }
      `}</style>

      <Background/>

      <div style={{position:"relative",zIndex:1}}>
        <Header masteredCount={masteredCount} expandedCount={expandedCount}/>

        {/* Hero */}
        <div style={{
          textAlign:"center",
          padding:"28px 16px 8px",
        }}>
          <div style={{
            display:"inline-block",
            background:"linear-gradient(135deg,rgba(168,85,247,0.15),rgba(56,189,248,0.1))",
            border:"1px solid rgba(168,85,247,0.3)",
            borderRadius:"999px",
            padding:"5px 18px",
            fontSize:"12px",fontWeight:800,color:"#a855f7",
            letterSpacing:"0.15em",marginBottom:"12px",
            fontFamily:"'Nunito',sans-serif",
          }}>🚀 14 WORLDS • {TOTAL_NODES} SKILLS TO MASTER</div>
          <h1 style={{
            fontSize:isMobile?"24px":"36px",
            fontWeight:900,color:"#fff",
            lineHeight:1.15,
            fontFamily:"'Nunito',sans-serif",
            textShadow:"0 0 40px rgba(168,85,247,0.5)",
            letterSpacing:"-0.02em",
          }}>
            Your Tech Quest<br/>
            <span style={{
              background:"linear-gradient(135deg,#a855f7,#38bdf8,#34d399)",
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
            }}>Starts Here</span>
          </h1>
          <p style={{
            fontSize:"14px",color:"rgba(255,255,255,0.45)",
            marginTop:"10px",fontWeight:700,
          }}>Tap a level to unlock skills. Collect ⭐ by mastering nodes!</p>
        </div>

        {/* Road */}
        <div style={{
          display:"flex",
          flexDirection:"column",
          alignItems:"center",
          padding:isMobile?"16px 16px 100px":"24px 16px 100px",
          position:"relative",
          maxWidth:"600px",
          margin:"0 auto",
        }}>
          {/* Mascot at current position */}
          <div style={{
            width:"100%",position:"relative",height:"0",overflow:"visible",
          }}>
            {activeCatIndex>=0&&<Mascot x={activePct}/>}
          </div>

          {CATEGORIES.map((cat,i)=>(
            <div key={cat.id} style={{width:"100%"}}>
              <WorldBanner index={i}/>
              <LevelNode
                cat={cat} index={i}
                expanded={!!expanded[cat.id]}
                onToggle={()=>toggleCat(cat.id)}
                mastered={mastered}
                onNodeToggle={toggleNode}
                isMobile={isMobile}
              />
            </div>
          ))}

          {/* Finish */}
          <div style={{
            marginTop:"24px",
            display:"flex",flexDirection:"column",alignItems:"center",gap:"12px",
          }}>
            <div style={{
              width:"6px",height:"40px",
              background:"linear-gradient(to bottom,rgba(251,191,36,0.5),transparent)",
            }}/>
            <div style={{
              background:"linear-gradient(135deg,#451a03,#1c0a00)",
              border:"3px solid #fbbf24",
              borderRadius:"24px",
              padding:"20px 32px",
              textAlign:"center",
              boxShadow: masteredCount===TOTAL_NODES
                ?"0 0 60px rgba(251,191,36,0.5), 0 0 0 6px rgba(251,191,36,0.15)"
                :"0 8px 32px rgba(0,0,0,0.5)",
              animation: masteredCount===TOTAL_NODES?"pulse 2s ease-in-out infinite":"none",
              transition:"box-shadow 0.5s ease",
            }}>
              <div style={{fontSize:"48px",marginBottom:"8px",
                animation:"sparkle 2s ease-in-out infinite"
              }}>
                {masteredCount===TOTAL_NODES?"🏆":"🎯"}
              </div>
              <div style={{
                fontSize:"15px",fontWeight:900,color:"#fbbf24",
                fontFamily:"'Nunito',sans-serif",letterSpacing:"0.05em",
              }}>
                {masteredCount===TOTAL_NODES
                  ?"🎉 FULL STACK HERO UNLOCKED!"
                  :`${masteredCount} / ${TOTAL_NODES} Skills Mastered`}
              </div>
              {masteredCount>0&&masteredCount<TOTAL_NODES&&(
                <div style={{
                  marginTop:"8px",fontSize:"12px",color:"rgba(251,191,36,0.6)",
                  fontFamily:"'Nunito',sans-serif",fontWeight:700,
                }}>
                  {Math.round(masteredCount/TOTAL_NODES*100)}% of the way to legend status!
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
