import { useState } from "react";

const curriculum = [
  {
    id: 1,
    icon: "🟢",
    title: "Getting Started",
    color: "#22c55e",
    topics: [
      {
        title: "What is Excel?",
        content: "Excel is a spreadsheet application by Microsoft used to organize, analyze, and visualize data using rows and columns.",
        demo: "basics",
        tip: "Excel files are called Workbooks. Each workbook can have multiple Sheets (tabs at the bottom)."
      },
      {
        title: "Navigating the Interface",
        content: "Excel has a Ribbon (toolbar), Name Box (cell address), Formula Bar, and the grid of Cells.",
        demo: "interface",
        tip: "Press Ctrl+Home to jump to cell A1. Press Ctrl+End to jump to the last used cell."
      },
      {
        title: "Entering Data",
        content: "Click a cell and type to enter data. Press Enter to move down, Tab to move right. Double-click to edit an existing cell.",
        demo: "data-entry",
        tip: "Press Ctrl+Z to undo. Press F2 to edit the selected cell without double-clicking."
      }
    ]
  },
  {
    id: 2,
    icon: "🔵",
    title: "Formulas & Functions",
    color: "#3b82f6",
    topics: [
      {
        title: "Basic Formulas",
        content: "All formulas start with =. You can do math directly: =10+5, =A1*B1, =C3-D3. Excel calculates instantly.",
        demo: "formulas",
        tip: "Click cells instead of typing their names! Excel auto-fills the reference."
      },
      {
        title: "SUM, AVERAGE, COUNT",
        content: "SUM adds numbers, AVERAGE finds the mean, COUNT counts cells with numbers. These are the most-used functions.",
        demo: "basic-functions",
        tip: "Select a range like A1:A10 and press Alt+= to instantly insert =SUM(A1:A10)."
      },
      {
        title: "IF Function",
        content: "=IF(condition, value_if_true, value_if_false). Example: =IF(A1>50, \"Pass\", \"Fail\") checks if A1 is greater than 50.",
        demo: "if-function",
        tip: "You can nest IFs: =IF(A1>90,\"A\",IF(A1>80,\"B\",\"C\")) for multiple conditions."
      },
      {
        title: "VLOOKUP",
        content: "=VLOOKUP(lookup_value, table_range, col_index, [exact]). Searches a column and returns a value from the same row.",
        demo: "vlookup",
        tip: "Use FALSE as the 4th argument for exact match. XLOOKUP is the modern replacement in newer Excel versions."
      }
    ]
  },
  {
    id: 3,
    icon: "🟠",
    title: "Formatting",
    color: "#f97316",
    topics: [
      {
        title: "Cell Formatting",
        content: "Format cells as Number, Currency, Date, Percentage, Text. Use the ribbon Home > Number group or press Ctrl+1.",
        demo: "formatting",
        tip: "Ctrl+Shift+$ applies Currency format. Ctrl+Shift+% applies Percentage format instantly."
      },
      {
        title: "Conditional Formatting",
        content: "Automatically color cells based on their values. Go to Home > Conditional Formatting > Highlight Cell Rules.",
        demo: "conditional",
        tip: "Use 'Color Scales' to create a heatmap across your data range — great for spotting highs and lows."
      }
    ]
  },
  {
    id: 4,
    icon: "🟣",
    title: "Charts & Visuals",
    color: "#a855f7",
    topics: [
      {
        title: "Creating Charts",
        content: "Select your data, go to Insert > Charts. Choose Bar, Line, Pie, Column etc. Excel auto-suggests chart types.",
        demo: "charts",
        tip: "Press F11 with data selected to instantly create a chart on a new sheet!"
      },
      {
        title: "Chart Customization",
        content: "Click the chart to see Design & Format tabs. Add titles, change colors, switch rows/columns, and add data labels.",
        demo: "chart-custom",
        tip: "Right-click any chart element (axis, bar, title) for quick formatting options specific to that element."
      }
    ]
  },
  {
    id: 5,
    icon: "🔴",
    title: "Data Tools",
    color: "#ef4444",
    topics: [
      {
        title: "Sort & Filter",
        content: "Sort: Data > Sort. Filter: Data > Filter (adds dropdowns). Filter lets you show only rows meeting certain criteria.",
        demo: "sort-filter",
        tip: "Press Ctrl+Shift+L to toggle AutoFilter on/off for the selected range."
      },
      {
        title: "Pivot Tables",
        content: "Pivot Tables summarize large data instantly. Insert > PivotTable. Drag fields to Rows, Columns, Values, Filters.",
        demo: "pivot",
        tip: "Right-click a PivotTable and choose 'Refresh' to update it after your source data changes."
      },
      {
        title: "Data Validation",
        content: "Control what users can enter. Data > Data Validation. Create dropdowns, number limits, or date ranges.",
        demo: "validation",
        tip: "Use 'Input Message' in Data Validation to show a helpful tooltip when users click the cell."
      }
    ]
  },
  {
    id: 6,
    icon: "⭐",
    title: "Pro Tips & Shortcuts",
    color: "#eab308",
    topics: [
      {
        title: "Essential Shortcuts",
        content: "Master these: Ctrl+C/V/X (copy/paste/cut), Ctrl+Z/Y (undo/redo), Ctrl+F (find), Ctrl+S (save), F4 (repeat last action / lock reference).",
        demo: "shortcuts",
        tip: "Ctrl+Arrow keys jump to the edge of data regions. Hold Shift+Arrow to select cells."
      },
      {
        title: "Absolute vs Relative References",
        content: "A1 is relative (changes when copied). $A$1 is absolute (stays fixed). $A1 locks column only. A$1 locks row only.",
        demo: "references",
        tip: "Press F4 while inside a cell reference to cycle through all 4 reference types (A1 → $A$1 → A$1 → $A1)."
      }
    ]
  }
];

const demos = {
  basics: (
    <div style={{fontFamily:"'Courier New', monospace", fontSize:13}}>
      <div style={{marginBottom:8, color:"#94a3b8", fontSize:12}}>📄 Sample Workbook</div>
      <div style={{display:"grid", gridTemplateColumns:"30px repeat(3, 80px)", gap:1}}>
        {["","A","B","C"].map((h,i) => (
          <div key={i} style={{background:"#1e293b",color:"#94a3b8",padding:"4px 6px",textAlign:"center",fontSize:11,fontWeight:600}}>{h}</div>
        ))}
        {[["1","Name","Score","Grade"],["2","Alice","88","B"],["3","Bob","95","A"],["4","Carol","72","C"]].map((row,ri) =>
          row.map((cell,ci) => (
            <div key={`${ri}-${ci}`} style={{
              background: ci===0 ? "#1e293b" : ri===0 ? "#0f172a" : "#0d1117",
              color: ci===0||ri===0 ? "#94a3b8" : "#e2e8f0",
              padding:"4px 6px", border:"1px solid #1e293b", textAlign: ci===0?"center":"left", fontSize:12
            }}>{cell}</div>
          ))
        )}
      </div>
      <div style={{marginTop:10, color:"#64748b", fontSize:11}}>↑ Rows are numbered, columns are lettered. Cell B2 = "88"</div>
    </div>
  ),
  interface: (
    <div style={{fontSize:12}}>
      {[["🎀 Ribbon","Tabs: Home, Insert, Formulas, Data, View..."],["📦 Name Box","Shows current cell address (e.g. A1)"],["📝 Formula Bar","Shows/edit cell content or formula"],["🔲 Cells","Intersection of row & column (e.g. C5)"],["📑 Sheet Tabs","Switch between sheets at the bottom"]].map(([label, desc]) => (
        <div key={label} style={{display:"flex", gap:10, marginBottom:8, alignItems:"flex-start"}}>
          <span style={{background:"#1e293b", padding:"2px 8px", borderRadius:4, whiteSpace:"nowrap", color:"#e2e8f0", fontSize:11}}>{label}</span>
          <span style={{color:"#94a3b8"}}>{desc}</span>
        </div>
      ))}
    </div>
  ),
  formulas: (
    <div style={{fontFamily:"monospace", fontSize:13}}>
      {[["=10+5","→ 15"],["=A1*B1","→ multiplies A1 × B1"],["=100-A2","→ subtracts A2 from 100"],["=C3/D3","→ divides C3 by D3"],["=(A1+B1)/2","→ average of two cells"]].map(([formula, result]) => (
        <div key={formula} style={{display:"flex", gap:16, marginBottom:7, alignItems:"center"}}>
          <span style={{background:"#0f2d40", color:"#38bdf8", padding:"3px 8px", borderRadius:4, minWidth:130}}>{formula}</span>
          <span style={{color:"#64748b"}}>{result}</span>
        </div>
      ))}
    </div>
  ),
  "basic-functions": (
    <div style={{fontFamily:"monospace", fontSize:12}}>
      {[
        ["=SUM(A1:A5)","Adds all values from A1 to A5","#22c55e"],
        ["=AVERAGE(B1:B10)","Mean of values in B1:B10","#3b82f6"],
        ["=COUNT(C1:C20)","Counts numeric cells in range","#a855f7"],
        ["=MAX(D1:D5)","Largest value in range","#f97316"],
        ["=MIN(D1:D5)","Smallest value in range","#ef4444"],
        ["=COUNTA(A:A)","Counts non-empty cells in col A","#eab308"]
      ].map(([fn,desc,clr]) => (
        <div key={fn} style={{marginBottom:8}}>
          <span style={{background:"#0d1117", color:clr, padding:"2px 8px", borderRadius:4, border:`1px solid ${clr}40`}}>{fn}</span>
          <span style={{color:"#64748b", marginLeft:10, fontSize:11}}>{desc}</span>
        </div>
      ))}
    </div>
  ),
  "if-function": (
    <div style={{fontFamily:"monospace", fontSize:12}}>
      <div style={{color:"#94a3b8", marginBottom:8}}>Syntax: =IF(test, if_true, if_false)</div>
      <div style={{background:"#0f2d40", borderRadius:6, padding:10, marginBottom:10}}>
        <div style={{color:"#38bdf8"}}>{"=IF(A1>50, \"Pass\", \"Fail\")"}</div>
        <div style={{color:"#64748b", fontSize:11, marginTop:4}}>If A1 is more than 50 → "Pass", else → "Fail"</div>
      </div>
      <div style={{background:"#1a0f2e", borderRadius:6, padding:10}}>
        <div style={{color:"#a78bfa"}}>{"=IF(B2=\"Yes\", 100, 0)"}</div>
        <div style={{color:"#64748b", fontSize:11, marginTop:4}}>If B2 contains "Yes" → 100, else → 0</div>
      </div>
    </div>
  ),
  vlookup: (
    <div style={{fontSize:12}}>
      <div style={{fontFamily:"monospace", background:"#0f2d40", padding:10, borderRadius:6, color:"#38bdf8", marginBottom:10}}>
        {"=VLOOKUP(E2, A2:C10, 2, FALSE)"}
      </div>
      <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, fontSize:11, color:"#94a3b8"}}>
        <div style={{background:"#1e293b", padding:8, borderRadius:4}}><b style={{color:"#e2e8f0"}}>E2</b><br/>What to search for</div>
        <div style={{background:"#1e293b", padding:8, borderRadius:4}}><b style={{color:"#e2e8f0"}}>A2:C10</b><br/>The table to search in</div>
        <div style={{background:"#1e293b", padding:8, borderRadius:4}}><b style={{color:"#e2e8f0"}}>2</b><br/>Return value from column 2</div>
        <div style={{background:"#1e293b", padding:8, borderRadius:4}}><b style={{color:"#e2e8f0"}}>FALSE</b><br/>Exact match required</div>
      </div>
    </div>
  ),
  shortcuts: (
    <div style={{fontSize:12}}>
      {[["Ctrl+C / Ctrl+V","Copy / Paste"],["Ctrl+Z / Ctrl+Y","Undo / Redo"],["Ctrl+F","Find & Replace"],["Ctrl+Home","Go to cell A1"],["Ctrl+Arrow","Jump to data edge"],["Alt+=","Auto-SUM selection"],["F2","Edit selected cell"],["F4","Repeat / Lock reference"],["Ctrl+Shift+L","Toggle Filter"],["Ctrl+1","Format Cells dialog"]].map(([key,desc]) => (
        <div key={key} style={{display:"flex", gap:12, marginBottom:7, alignItems:"center"}}>
          <span style={{background:"#1e293b", border:"1px solid #334155", color:"#e2e8f0", padding:"2px 8px", borderRadius:4, fontFamily:"monospace", fontSize:11, minWidth:160}}>{key}</span>
          <span style={{color:"#94a3b8"}}>{desc}</span>
        </div>
      ))}
    </div>
  ),
  references: (
    <div style={{fontSize:12}}>
      {[
        ["A1","Relative — both change when copied","#94a3b8"],
        ["$A$1","Absolute — nothing changes","#22c55e"],
        ["$A1","Mixed — only column A is locked","#f97316"],
        ["A$1","Mixed — only row 1 is locked","#3b82f6"]
      ].map(([ref,desc,clr]) => (
        <div key={ref} style={{display:"flex", gap:12, marginBottom:10, alignItems:"center"}}>
          <span style={{color:clr, fontFamily:"monospace", fontSize:16, minWidth:60, fontWeight:700}}>{ref}</span>
          <span style={{color:"#94a3b8"}}>{desc}</span>
        </div>
      ))}
      <div style={{background:"#1e293b", padding:8, borderRadius:6, marginTop:8, fontSize:11, color:"#64748b"}}>
        💡 Use $ in formulas like <span style={{color:"#38bdf8", fontFamily:"monospace"}}>=$B$1*A2</span> to keep B1 fixed while copying down
      </div>
    </div>
  ),
  default: (
    <div style={{color:"#64748b", fontSize:13, textAlign:"center", paddingTop:20}}>
      Select a topic to see the demo here ✨
    </div>
  )
};

export default function ExcelLearner() {
  const [activeModule, setActiveModule] = useState(null);
  const [activeTopic, setActiveTopic] = useState(null);
  const [quizMode, setQuizMode] = useState(false);
  const [quizAnswer, setQuizAnswer] = useState(null);
  const [completedTopics, setCompletedTopics] = useState(new Set());

  const quizzes = [
    { q: "What symbol starts every formula in Excel?", options: ["#","=","+","@"], answer: 1 },
    { q: "Which function adds a range of numbers?", options: ["ADD()","PLUS()","SUM()","TOTAL()"], answer: 2 },
    { q: "What does Ctrl+Z do?", options: ["Redo","Save","Undo","Find"], answer: 2 },
    { q: "What does $A$1 mean?", options: ["Dollar value","Absolute reference","Sheet name","Error"], answer: 1 },
    { q: "Which tool summarizes large data with drag & drop?", options: ["Chart","VLOOKUP","PivotTable","Filter"], answer: 2 },
  ];
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  const currentTopic = activeTopic !== null && activeModule !== null
    ? curriculum[activeModule].topics[activeTopic]
    : null;

  const totalTopics = curriculum.reduce((a, m) => a + m.topics.length, 0);
  const progress = Math.round((completedTopics.size / totalTopics) * 100);

  const markDone = () => {
    if (activeModule !== null && activeTopic !== null) {
      const key = `${activeModule}-${activeTopic}`;
      setCompletedTopics(prev => new Set([...prev, key]));
    }
  };

  const handleQuizAnswer = (idx) => {
    setQuizAnswer(idx);
    if (idx === quizzes[quizIndex].answer) setQuizScore(s => s + 1);
  };

  const nextQuiz = () => {
    if (quizIndex + 1 >= quizzes.length) { setQuizDone(true); return; }
    setQuizIndex(i => i + 1);
    setQuizAnswer(null);
  };

  const resetQuiz = () => {
    setQuizIndex(0); setQuizScore(0); setQuizDone(false); setQuizAnswer(null);
  };

  return (
    <div style={{
      minHeight:"100vh", background:"#0a0f1a",
      fontFamily:"'Segoe UI', system-ui, sans-serif",
      color:"#e2e8f0", display:"flex", flexDirection:"column"
    }}>
      {/* Header */}
      <div style={{
        background:"linear-gradient(135deg,#1a3a2a 0%,#0f2d40 50%,#1a1a3a 100%)",
        padding:"24px 28px 16px", borderBottom:"1px solid #1e3a2a"
      }}>
        <div style={{display:"flex", alignItems:"center", gap:12, marginBottom:12}}>
          <div style={{fontSize:28}}>📊</div>
          <div>
            <div style={{fontSize:20, fontWeight:700, letterSpacing:"-0.5px"}}>
              MS Excel <span style={{color:"#22c55e"}}>Masterclass</span>
            </div>
            <div style={{fontSize:12, color:"#64748b"}}>Interactive Learning — {totalTopics} topics · 6 modules</div>
          </div>
          <div style={{marginLeft:"auto", display:"flex", gap:8}}>
            <button onClick={() => {setQuizMode(false); setActiveModule(null); setActiveTopic(null);}}
              style={{background: !quizMode ? "#22c55e20" : "transparent", border:`1px solid ${!quizMode?"#22c55e":"#334155"}`,
              color: !quizMode?"#22c55e":"#64748b", padding:"5px 12px", borderRadius:6, cursor:"pointer", fontSize:12}}>
              📚 Learn
            </button>
            <button onClick={() => {setQuizMode(true); resetQuiz();}}
              style={{background: quizMode ? "#3b82f620" : "transparent", border:`1px solid ${quizMode?"#3b82f6":"#334155"}`,
              color: quizMode?"#3b82f6":"#64748b", padding:"5px 12px", borderRadius:6, cursor:"pointer", fontSize:12}}>
              🧠 Quiz
            </button>
          </div>
        </div>
        {/* Progress Bar */}
        <div style={{display:"flex", alignItems:"center", gap:10}}>
          <div style={{flex:1, height:6, background:"#1e293b", borderRadius:3, overflow:"hidden"}}>
            <div style={{width:`${progress}%`, height:"100%", background:"linear-gradient(90deg,#22c55e,#38bdf8)", borderRadius:3, transition:"width 0.5s"}}/>
          </div>
          <span style={{fontSize:12, color:"#64748b", minWidth:50}}>{progress}% done</span>
        </div>
      </div>

      {quizMode ? (
        /* QUIZ MODE */
        <div style={{flex:1, display:"flex", alignItems:"center", justifyContent:"center", padding:24}}>
          <div style={{maxWidth:480, width:"100%"}}>
            {quizDone ? (
              <div style={{textAlign:"center"}}>
                <div style={{fontSize:48, marginBottom:12}}>{quizScore >= 4 ? "🏆" : quizScore >= 2 ? "🎯" : "📖"}</div>
                <div style={{fontSize:22, fontWeight:700, marginBottom:8}}>Quiz Complete!</div>
                <div style={{fontSize:36, fontWeight:800, color:"#22c55e", marginBottom:4}}>{quizScore}/{quizzes.length}</div>
                <div style={{color:"#64748b", marginBottom:24}}>
                  {quizScore >= 4 ? "Excellent! You're an Excel pro! 🎉" : quizScore >= 2 ? "Good job! Keep practicing!" : "Keep learning — you'll get there!"}
                </div>
                <button onClick={resetQuiz} style={{background:"#22c55e", color:"#000", border:"none",
                  padding:"10px 24px", borderRadius:8, cursor:"pointer", fontWeight:700, fontSize:14}}>
                  Try Again
                </button>
              </div>
            ) : (
              <div>
                <div style={{color:"#64748b", fontSize:12, marginBottom:8}}>Question {quizIndex+1} of {quizzes.length}</div>
                <div style={{fontSize:18, fontWeight:600, marginBottom:20, lineHeight:1.4}}>
                  {quizzes[quizIndex].q}
                </div>
                <div style={{display:"flex", flexDirection:"column", gap:10}}>
                  {quizzes[quizIndex].options.map((opt, i) => {
                    let bg = "#0d1117", border = "#1e293b", color = "#e2e8f0";
                    if (quizAnswer !== null) {
                      if (i === quizzes[quizIndex].answer) { bg="#052e16"; border="#22c55e"; color="#22c55e"; }
                      else if (i === quizAnswer && i !== quizzes[quizIndex].answer) { bg="#2d0a0a"; border="#ef4444"; color="#ef4444"; }
                    }
                    return (
                      <button key={i} onClick={() => quizAnswer===null && handleQuizAnswer(i)}
                        style={{background:bg, border:`1px solid ${border}`, color, padding:"12px 16px",
                          borderRadius:8, cursor: quizAnswer===null?"pointer":"default",
                          textAlign:"left", fontSize:14, transition:"all 0.2s"}}>
                        <span style={{color:"#64748b", marginRight:10}}>{["A","B","C","D"][i]}.</span> {opt}
                      </button>
                    );
                  })}
                </div>
                {quizAnswer !== null && (
                  <div style={{marginTop:16, textAlign:"right"}}>
                    <button onClick={nextQuiz} style={{background:"#3b82f6", color:"#fff", border:"none",
                      padding:"8px 20px", borderRadius:8, cursor:"pointer", fontWeight:600}}>
                      {quizIndex + 1 >= quizzes.length ? "See Results" : "Next →"}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* LEARN MODE */
        <div style={{flex:1, display:"flex", overflow:"hidden"}}>
          {/* Sidebar */}
          <div style={{width:220, background:"#080d15", borderRight:"1px solid #1e293b", overflowY:"auto", padding:"12px 0"}}>
            {curriculum.map((mod, mi) => (
              <div key={mod.id}>
                <button onClick={() => setActiveModule(activeModule===mi ? null : mi)}
                  style={{width:"100%", background:"transparent", border:"none", padding:"8px 16px",
                    display:"flex", alignItems:"center", gap:8, cursor:"pointer",
                    color: activeModule===mi ? mod.color : "#94a3b8",
                    borderLeft: activeModule===mi ? `3px solid ${mod.color}` : "3px solid transparent"}}>
                  <span style={{fontSize:14}}>{mod.icon}</span>
                  <span style={{fontSize:12, fontWeight:600, textAlign:"left"}}>{mod.title}</span>
                </button>
                {activeModule===mi && mod.topics.map((t, ti) => {
                  const key = `${mi}-${ti}`;
                  const done = completedTopics.has(key);
                  return (
                    <button key={ti} onClick={() => setActiveTopic(ti)}
                      style={{width:"100%", background: activeTopic===ti ? "#0f1f2e" : "transparent",
                        border:"none", padding:"6px 16px 6px 36px",
                        display:"flex", alignItems:"center", gap:6, cursor:"pointer",
                        color: activeTopic===ti ? "#e2e8f0" : "#64748b",
                        borderLeft: activeTopic===ti ? `3px solid ${mod.color}` : "3px solid transparent"}}>
                      <span style={{fontSize:11}}>{done ? "✅" : "○"}</span>
                      <span style={{fontSize:11, textAlign:"left"}}>{t.title}</span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Main Content */}
          <div style={{flex:1, overflowY:"auto", padding:24}}>
            {!currentTopic ? (
              <div style={{maxWidth:600}}>
                <div style={{fontSize:22, fontWeight:700, marginBottom:8}}>
                  Welcome to Excel Masterclass! 👋
                </div>
                <div style={{color:"#64748b", marginBottom:24, lineHeight:1.6}}>
                  Click any module on the left to start learning. Each topic has an explanation, interactive demo, and a pro tip.
                </div>
                <div style={{display:"grid", gridTemplateColumns:"repeat(2, 1fr)", gap:12}}>
                  {curriculum.map((mod, mi) => (
                    <div key={mod.id} onClick={() => {setActiveModule(mi); setActiveTopic(0);}}
                      style={{background:"#0d1117", border:`1px solid ${mod.color}30`, borderRadius:10,
                        padding:14, cursor:"pointer", transition:"all 0.2s"}}
                      onMouseEnter={e => e.currentTarget.style.borderColor=mod.color}
                      onMouseLeave={e => e.currentTarget.style.borderColor=`${mod.color}30`}>
                      <div style={{fontSize:20, marginBottom:6}}>{mod.icon}</div>
                      <div style={{fontSize:13, fontWeight:600, color:mod.color}}>{mod.title}</div>
                      <div style={{fontSize:11, color:"#64748b", marginTop:2}}>{mod.topics.length} topics</div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div style={{maxWidth:620}}>
                <div style={{color:curriculum[activeModule].color, fontSize:11, fontWeight:600,
                  textTransform:"uppercase", letterSpacing:"1px", marginBottom:8}}>
                  {curriculum[activeModule].icon} {curriculum[activeModule].title}
                </div>
                <div style={{fontSize:20, fontWeight:700, marginBottom:12}}>{currentTopic.title}</div>
                <div style={{color:"#94a3b8", lineHeight:1.7, marginBottom:20, fontSize:14}}>
                  {currentTopic.content}
                </div>

                {/* Demo Box */}
                <div style={{background:"#0d1117", border:"1px solid #1e293b", borderRadius:10,
                  padding:16, marginBottom:16}}>
                  <div style={{fontSize:11, color:"#334155", fontWeight:600, marginBottom:12, textTransform:"uppercase", letterSpacing:"1px"}}>
                    Interactive Demo
                  </div>
                  {demos[currentTopic.demo] || demos.default}
                </div>

                {/* Tip Box */}
                <div style={{background:"#0f2d1a", border:"1px solid #22c55e30",
                  borderRadius:10, padding:14, marginBottom:20}}>
                  <div style={{fontSize:11, color:"#22c55e", fontWeight:700, marginBottom:6}}>💡 PRO TIP</div>
                  <div style={{fontSize:13, color:"#94a3b8", lineHeight:1.6}}>{currentTopic.tip}</div>
                </div>

                {/* Navigation */}
                <div style={{display:"flex", gap:10, alignItems:"center"}}>
                  <button onClick={() => {
                    if (activeTopic > 0) setActiveTopic(t => t-1);
                    else if (activeModule > 0) { setActiveModule(m => m-1); setActiveTopic(curriculum[activeModule-1].topics.length-1); }
                  }} style={{background:"#1e293b", border:"1px solid #334155", color:"#94a3b8",
                    padding:"8px 14px", borderRadius:8, cursor:"pointer", fontSize:13}}>
                    ← Prev
                  </button>
                  <button onClick={markDone}
                    style={{background: completedTopics.has(`${activeModule}-${activeTopic}`) ? "#052e16" : "#0f2d40",
                      border:`1px solid ${completedTopics.has(`${activeModule}-${activeTopic}`) ? "#22c55e" : "#3b82f6"}`,
                      color: completedTopics.has(`${activeModule}-${activeTopic}`) ? "#22c55e" : "#38bdf8",
                      padding:"8px 14px", borderRadius:8, cursor:"pointer", fontSize:13}}>
                    {completedTopics.has(`${activeModule}-${activeTopic}`) ? "✅ Done" : "Mark Done"}
                  </button>
                  <button onClick={() => {
                    markDone();
                    const mod = curriculum[activeModule];
                    if (activeTopic < mod.topics.length - 1) setActiveTopic(t => t+1);
                    else if (activeModule < curriculum.length - 1) { setActiveModule(m => m+1); setActiveTopic(0); }
                  }} style={{background:"#22c55e", border:"none", color:"#000",
                    padding:"8px 14px", borderRadius:8, cursor:"pointer", fontSize:13, fontWeight:600}}>
                    Next →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
