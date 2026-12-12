 "use client";
import {useState} from "react";
import {CheckCircle2, XCircle, RotateCcw} from "lucide-react";
export default function Quiz({quiz}) {
 const [selected,setSelected]=useState(null); const [submitted,setSubmitted]=useState(false);
 const correct=selected===quiz.answer;
 return <div className="quiz-box">
   <div className="eyebrow">KNOWLEDGE CHECK</div><h3>{quiz.question}</h3>
   <div className="quiz-options">{quiz.options.map((option,i)=><button key={option} className={`quiz-option ${submitted&&i===quiz.answer?"correct":""} ${submitted&&selected===i&&!correct?"wrong":""}`} onClick={()=>{if(!submitted)setSelected(i)}} disabled={submitted}><span>{String.fromCharCode(65+i)}</span>{option}</button>)}</div>
   {!submitted?<button className="button button-primary quiz-submit" disabled={selected===null} onClick={()=>setSubmitted(true)}>Check answer</button>:<div className={correct?"quiz-feedback good":"quiz-feedback bad"}>{correct?<CheckCircle2/>:<XCircle/>}<div><b>{correct?"Correct!":"Not quite."}</b><p>{quiz.explanation}</p></div></div>}
   {submitted&&<button className="reset-quiz" onClick={()=>{setSelected(null);setSubmitted(false)}}><RotateCcw size={14}/> Try again</button>}
 </div>;
}
