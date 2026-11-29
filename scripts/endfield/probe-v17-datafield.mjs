#!/usr/bin/env node
// Read-only Datafield character-profile probe in a fresh, anonymous Chromium.
// Keeps datafield.cc editorial/numeric model separate from official SKPORT.
import {chromium} from "playwright";
const browser=await chromium.launch({headless:true,args:["--no-sandbox","--disable-dev-shm-usage"]});
try{
 const page=await browser.newPage({locale:"en-US",viewport:{width:1440,height:1000}});
 for(const slug of ["argent-flow","kay"]){
  try{
   const url="https://datafield.cc/characters/"+slug;
   const response=await page.goto(url,{waitUntil:"domcontentloaded",timeout:60000});
   await page.waitForTimeout(8500);
   const data=await page.evaluate(()=>{
    const body=document.querySelector("main")??document.body;
    const headings=[...body.querySelectorAll("h1,h2,h3,h4")].map(x=>(x.innerText??"").trim()).filter(Boolean);
    const content=(body.innerText??"").replace(/\n{4,}/g,"\n\n\n").trim();
    const tables=[...body.querySelectorAll("table")].map(t=>(t.innerText??"").trim().slice(0,3800));
    return {title:document.title,headings,text:content.slice(0,30000),tables:tables.slice(0,14)};
   });
   console.log("DATAFIELD_V17_CHARACTER",JSON.stringify({slug,url,http:response?.status(),...data}));
  }catch(err){console.log("DATAFIELD_V17_UNAVAILABLE",JSON.stringify({slug,reason:String(err).slice(0,250)}))}
 }
}finally{await browser.close();}
