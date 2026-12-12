import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowLeft,Clock3,BookOpen,Terminal,Lightbulb,ShieldCheck,ChevronRight} from "lucide-react";
import SiteShell from "../../../components/site-shell";
import Quiz from "../../../components/quiz";
import {categories,lessons} from "../../../data/content";
export function generateStaticParams(){return lessons.map(l=>({slug:l.slug}));}
export async function generateMetadata({params}){const {slug}=await params;const l=lessons.find(x=>x.slug===slug);return {title:l?`${l.title} | Cyber Academy`:"Lesson not found",description:l?.subtitle};}
export default async function LessonPage({params}){const {slug}=await params;const lesson=lessons.find(l=>l.slug===slug);if(!lesson)notFound();const category=categories.find(c=>c.slug===lesson.category);
 return <SiteShell><main className="lesson-page"><Link href={`/category/${lesson.category}`} className="back-link"><ArrowLeft size={15}/> {category?.title||"Back to category"}</Link><div className="lesson-hero"><div className="eyebrow">CYBER ACADEMY / {category?.title?.toUpperCase()}</div><h1 className="page-title">{lesson.title}<span>.</span></h1><p className="page-intro">{lesson.subtitle}</p><div className="category-meta"><span className={`level level-${lesson.level.toLowerCase()}`}>{lesson.level}</span><span><Clock3 size={14}/> {lesson.minutes} min read</span><span><BookOpen size={14}/> Concept lesson</span></div></div>
 <div className="lesson-layout"><article className="lesson-content">
  <section className="content-block"><h2>1. Understand it simply</h2><p>{lesson.intro}</p><div className="analogy-box"><div className="callout-title"><Lightbulb size={17}/> REAL-LIFE ANALOGY</div><p>{lesson.analogy}</p></div></section>
  {lesson.sections.map((s,i)=><section className="content-block" key={s[0]}><h2>{i+2}. {s[0]}</h2><ul>{s[1].map(item=><li key={item}>{item}</li>)}</ul></section>)}
  <section className="content-block"><h2>Real-world example</h2><div className="example-box"><span className="callout-title"><ShieldCheck size={16}/> IN PRACTICE</span><p>{lesson.example}</p></div></section>
  <section className="content-block"><h2>Practical exercises</h2><p className="muted-copy">Run these only on your own device or in an environment where you have permission.</p>{lesson.practical.map((p,i)=><div className="practical-item" key={p[0]}><h3>{i+1}. {p[0]}</h3><pre><code>{p[1]}</code></pre></div>)}</section>
  <section className="content-block"><h2>Interview questions</h2><div className="interview-list">{lesson.questions.map((q,i)=><details key={q[0]}><summary><span>Q{i+1}.</span> {q[0]}</summary><p>{q[1]}</p></details>)}</div></section>
  <section className="content-block"><Quiz quiz={lesson.quiz}/></section>
  <div className="lesson-end"><ShieldCheck size={20}/><div><b>Concept complete.</b><p>Understanding comes from explaining the idea in your own words and practicing safely.</p></div></div>
  <Link href={`/category/${lesson.category}`} className="next-link">Back to {category?.title}<ChevronRight size={16}/></Link>
 </article><aside className="lesson-sidebar"><div className="sidebar-card"><div className="eyebrow">IN THIS LESSON</div><a href="#top">Simple explanation</a><a href="#top">Core concepts</a><a href="#top">Real-world example</a><a href="#top">Practical exercises</a><a href="#top">Interview questions</a><a href="#top">Knowledge check</a><div className="sidebar-tip"><b>Study advice</b><p>Pause after each section. Try to explain the concept without looking at the page.</p></div></div></aside></div></main></SiteShell>
}
