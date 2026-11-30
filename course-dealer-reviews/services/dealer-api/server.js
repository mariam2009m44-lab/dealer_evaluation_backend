const express = require("express");
const cors = require("cors");
const fs = require("node:fs");
const path = require("node:path");

const app = express();
app.use(cors());
app.use(express.json());
const seed = JSON.parse(fs.readFileSync(path.join(__dirname, "data", "dealers.json"), "utf8"));
let dealers = seed.dealers.map(d => ({...d, reviews:[...d.reviews]}));

const positive = ["great","excellent","good","helpful","wonderful","amazing","awesome","fantastic","رائع","ممتاز","جيد","خدمة رائعة","ممتازة"];
const negative = ["bad","poor","terrible","awful","rude","disappoint","slow","سيء","سيئة","وحش","بطيء"];
function analyze(text) {
  const t = String(text || "").toLowerCase();
  const pos = positive.filter(w => t.includes(w)).length;
  const neg = negative.filter(w => t.includes(w)).length;
  const sentiment = pos > neg ? "positive" : neg > pos ? "negative" : "neutral";
  return { text, sentiment, score: pos - neg };
}
app.get("/health", (_req,res)=>res.json({status:"ok",service:"dealer-review-api"}));
app.get("/fetchDealers", (_req,res)=>res.json(dealers.map(({reviews,...dealer})=>dealer)));
app.get("/fetchDealers/:state", (req,res)=>{
  const state = req.params.state.toLowerCase();
  res.json(dealers.filter(d=>d.state.toLowerCase()===state).map(({reviews,...dealer})=>dealer));
});
app.get("/fetchDealer/:id", (req,res)=>{
  const dealer=dealers.find(d=>String(d.id)===req.params.id);
  if(!dealer)return res.status(404).json({error:"Dealer not found"});
  const {reviews,...publicDealer}=dealer;res.json(publicDealer);
});
app.get("/fetchReviews/dealer/:id", (req,res)=>{
  const dealer=dealers.find(d=>String(d.id)===req.params.id);
  if(!dealer)return res.status(404).json({error:"Dealer not found"});
  res.json(dealer.reviews);
});
app.get("/fetchReviews", (_req,res)=>res.json(dealers.flatMap(d=>d.reviews.map(r=>({...r,dealerId:d.id,dealerName:d.name})))));
app.post("/insertReview", (req,res)=>{
  const {dealerId,name,review,rating}=req.body||{};
  const dealer=dealers.find(d=>String(d.id)===String(dealerId));
  if(!dealer)return res.status(404).json({error:"Dealer not found"});
  if(!review||!String(review).trim()||!Number.isInteger(Number(rating))||Number(rating)<1||Number(rating)>5)
    return res.status(400).json({error:"review and rating (1-5) are required"});
  const newReview={id:Date.now(),name:String(name||"Guest").slice(0,100),review:String(review).trim().slice(0,2000),rating:Number(rating)};
  dealer.reviews.push(newReview);res.status(201).json(newReview);
});
app.get("/analyze/:text", (req,res)=>res.json(analyze(decodeURIComponent(req.params.text))));
app.post("/analyze", (req,res)=>res.json(analyze(req.body?.text||"")));
const port=Number(process.env.PORT||3001);
if(require.main===module)app.listen(port,"0.0.0.0",()=>console.log("Dealer Review API listening on "+port));
module.exports={app,analyze};
