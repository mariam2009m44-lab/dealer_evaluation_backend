import React,{useEffect,useState} from "react";
import Register from "./components/Register/Register.jsx";
import Login from "./components/Login/Login.jsx";
const API=import.meta.env.VITE_DEALER_API_URL||"http://localhost:3001";
export default function App(){
 const [dealers,setDealers]=useState([]),[selected,setSelected]=useState(null),[reviews,setReviews]=useState([]),[state,setState]=useState(""),[error,setError]=useState("");
 const [mode,setMode]=useState("dealers"),[sentiment,setSentiment]=useState(null);
 async function loadDealers(){try{const url=state?API+"/fetchDealers/"+encodeURIComponent(state):API+"/fetchDealers";const r=await fetch(url);if(!r.ok)throw new Error("API request failed");setDealers(await r.json());setError("");}catch(e){setError("Cannot connect to Express API. Start the API service on port 3001.");}}
 useEffect(()=>{loadDealers();},[state]);
 async function chooseDealer(d){setSelected(d);try{const r=await fetch(API+"/fetchReviews/dealer/"+d.id);setReviews(await r.json());}catch{setReviews([]);}}
 return <div className="app"><header><div><small>COURSE PROJECT</small><h1>Dealer Reviews</h1></div><nav><button onClick={()=>setMode("dealers")}>Dealers</button><button onClick={()=>setMode("login")}>Login</button><button onClick={()=>setMode("register")}>Register</button><button onClick={()=>setMode("sentiment")}>Sentiment</button></nav></header>
 {error&&<p className="notice">{error}</p>}
 {mode==="dealers"&&<main><div className="heading"><div><h2>Find a dealership</h2><p>Browse the demo dealer list and read sample reviews.</p></div><select value={state} onChange={e=>setState(e.target.value)}><option value="">All states</option><option>Kansas</option><option>Missouri</option><option>Texas</option></select></div><section className="grid">{dealers.map(d=><article className="dealer" key={d.id}><p className="state">{d.state}</p><h3>{d.name}</h3><p>{d.city} · {d.address}</p><button onClick={()=>chooseDealer(d)}>View reviews</button></article>)}</section>{selected&&<section className="panel"><button className="back" onClick={()=>setSelected(null)}>← Back</button><h2>{selected.name}</h2><h3>Customer reviews</h3>{reviews.length?reviews.map((r,i)=><article className="review" key={r.id||i}><b>{r.name||"Guest"} · {r.rating}/5</b><p>{r.review}</p></article>):<p>No reviews yet.</p>}</section>}</main>}
 {mode==="login"&&<main className="panel"><Login onSubmit={()=>setError("This React form is a UI demonstration. Use the Django /login/ page for working authentication.")}/></main>}
 {mode==="register"&&<main className="panel"><Register onSubmit={()=>setError("This React form is a UI demonstration. Use the Django /register/ page to create an account.")}/></main>}
 {mode==="sentiment"&&<main className="panel"><h2>Sentiment Analyzer</h2><form onSubmit={async e=>{e.preventDefault();const text=e.target.elements.text.value;const r=await fetch(API+"/analyze",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text})});setSentiment(await r.json());}}><label>Review<textarea name="text" placeholder="Great service!" required/></label><button>Analyze</button></form>{sentiment&&<p className="notice">Sentiment: {sentiment.sentiment} · Score {sentiment.score}</p>}</main>}
 <footer>Demo UI · Express API: {API}</footer></div>;
}
