const express = require("express");
const cors = require("cors");
const fs = require("node:fs");
const path = require("node:path");
const { MongoClient } = require("mongodb");

const app = express();
app.use(cors());
app.use(express.json());
const seed = JSON.parse(fs.readFileSync(path.join(__dirname, "data", "dealers.json"), "utf8"));
let memoryDealers = seed.dealers.map(d => ({...d, reviews:[...d.reviews]}));
let client = null;
let mongoDb = null;

async function connectMongo() {
  if (!process.env.MONGODB_URI) return null;
  client = new MongoClient(process.env.MONGODB_URI);
  await client.connect();
  mongoDb = client.db(process.env.MONGODB_DB || "dealer_reviews");
  console.log("MongoDB connected");
  return mongoDb;
}
async function getDealers() {
  if (!mongoDb) return memoryDealers;
  const docs = await mongoDb.collection("dealers").find({}).toArray();
  return docs.map(d=>({...d, id:Number(d.id ?? d.dealerId ?? d._id)}));
}
async function getReviews(dealerId) {
  if (!mongoDb) return memoryDealers.find(d=>String(d.id)===String(dealerId))?.reviews || null;
  const dealer = await mongoDb.collection("dealers").findOne({$or:[{id:Number(dealerId)},{dealerId:Number(dealerId)}]});
  if (!dealer) return null;
  const collection = mongoDb.collection("reviews");
  const external = await collection.find({dealerId:Number(dealerId)}).toArray();
  if (external.length) return external.map(r=>({...r,id:String(r._id)}));
  return dealer.reviews || [];
}
const positive = ["great","excellent","good","helpful","wonderful","amazing","awesome","fantastic","رائع","ممتاز","جيد","خدمة رائعة"];
const negative = ["bad","poor","terrible","awful","rude","disappoint","slow","سيء","سيئة","وحش","بطيء"];
function analyze(text) {
  const t=String(text||"").toLowerCase();
  const pos=positive.filter(w=>t.includes(w)).length;
  const neg=negative.filter(w=>t.includes(w)).length;
  return {text,sentiment:pos>neg?"positive":neg>pos?"negative":"neutral",score:pos-neg};
}
app.get("/health",(_req,res)=>res.json({status:"ok",service:"dealer-review-api",database:mongoDb?"mongodb":"sample-data"}));
app.get("/fetchDealers",async(_req,res)=>{try{const data=await getDealers();res.json(data.map(({reviews,...d})=>d));}catch(e){res.status(500).json({error:"Unable to load dealers"});}});
app.get("/fetchDealers/:state",async(req,res)=>{try{const data=await getDealers();res.json(data.filter(d=>String(d.state||"").toLowerCase()===req.params.state.toLowerCase()).map(({reviews,...d})=>d));}catch(e){res.status(500).json({error:"Unable to load dealers"});}});
app.get("/fetchDealer/:id",async(req,res)=>{try{const data=await getDealers();const d=data.find(x=>String(x.id)===req.params.id);if(!d)return res.status(404).json({error:"Dealer not found"});const {reviews,...publicDealer}=d;res.json(publicDealer);}catch(e){res.status(500).json({error:"Unable to load dealer"});}});
app.get("/fetchReviews/dealer/:id",async(req,res)=>{try{const reviews=await getReviews(req.params.id);if(reviews===null)return res.status(404).json({error:"Dealer not found"});res.json(reviews);}catch(e){res.status(500).json({error:"Unable to load reviews"});}});
app.get("/fetchReviews",async(_req,res)=>{try{const dealers=await getDealers();res.json(dealers.flatMap(d=>(d.reviews||[]).map(r=>({...r,dealerId:d.id,dealerName:d.name}))));}catch(e){res.status(500).json({error:"Unable to load reviews"});}});
app.post("/insertReview",async(req,res)=>{const {dealerId,name,review,rating}=req.body||{};try{const dealers=await getDealers();const dealer=dealers.find(d=>String(d.id)===String(dealerId));if(!dealer)return res.status(404).json({error:"Dealer not found"});if(!review||!String(review).trim()||!Number.isInteger(Number(rating))||Number(rating)<1||Number(rating)>5)return res.status(400).json({error:"review and rating (1-5) are required"});const doc={dealerId:Number(dealerId),name:String(name||"Guest").slice(0,100),review:String(review).trim().slice(0,2000),rating:Number(rating),createdAt:new Date()};if(mongoDb){const result=await mongoDb.collection("reviews").insertOne(doc);return res.status(201).json({...doc,id:String(result.insertedId)});}doc.id=Date.now();dealer.reviews.push(doc);return res.status(201).json(doc);}catch(e){res.status(500).json({error:"Unable to save review"});}});
app.get("/analyze/:text",(req,res)=>res.json(analyze(decodeURIComponent(req.params.text))));
app.post("/analyze",(req,res)=>res.json(analyze(req.body?.text||"")));
const port=Number(process.env.PORT||3001);
if(require.main===module)connectMongo().catch(err=>console.error("MongoDB unavailable; sample-data mode:",err.message)).finally(()=>app.listen(port,"0.0.0.0",()=>console.log("Dealer Review API listening on "+port)));
module.exports={app,analyze,connectMongo};
