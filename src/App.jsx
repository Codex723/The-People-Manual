import {useEffect,useState} from 'react';
import {site,categories,books,bundle} from './content';
import Pic from './Pic';
import HomeFx from './Home';
import Footer from './Footer';
import About from './About';
const catName=c=>categories.find(x=>x[0]===c)?.[1];
const Cover=({b})=>{const [src,setSrc]=useState(b.cover);return <div className={'cover c'+categories.findIndex(c=>c[0]===b.cat)}>{src?<img src={src} alt={b.title} onError={()=>setSrc(src===b.cover?'/images/'+b.cat+'.jpg':'')}/>:<><img src="/mark.png" alt=""/><strong>{b.title}</strong><span>{catName(b.cat)}</span></>}</div>};
const Buy=({b})=>b.whopUrl?<a className="btn" href={b.whopUrl}>Buy now</a>:<button className="btn" disabled>Coming soon</button>;
const Card=({b})=><article className="book"><a href={'#/book/'+b.id}><Cover b={b}/></a><small>{catName(b.cat)}</small><h3>{b.title}</h3><p>{b.short}</p><div className="row"><b>{b.price||'Coming soon'}</b><a className="link" href={'#/book/'+b.id}>View ebook</a></div><Buy b={b}/></article>;
const Section=({title,more,children,tint})=><section className={tint?'tint':''}><div className="w"><div className="row head"><h2>{title}</h2>{more&&<a className="link" href={more}>View all</a>}</div>{children}</div></section>;
const Cats=()=><div className="grid">{categories.map(([id,n,d])=><a className="cat" key={id} href={'#/ebooks/'+id}><Pic name={id} alt={n}/><h3>{n}</h3><p>{d}</p></a>)}</div>;
function Form({label,message}){
 const [state,set]=useState('');
 const send=async e=>{e.preventDefault();const f=e.target;
  if(!site.formEndpoint)return set('This form is not connected yet.');
  try{const r=await fetch(site.formEndpoint,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});if(!r.ok)throw 0;f.reset();set('Thank you. We received it.')}catch{set('That did not send. Please try again.')}};
 return <form onSubmit={send}><input name="email" type="email" required placeholder="Your email" aria-label="Your email"/>{message&&<><select name="topic" aria-label="Topic"><option>Customer support</option><option>Partnership or collaboration</option></select><textarea name="message" rows="5" required placeholder="Your message" aria-label="Your message"/></>}<button className="btn">{label}</button><p role="status">{state}</p></form>}
const Home=()=><HomeFx
 featured={<><Section title="Our ebooks" more="#/ebooks"><div className="grid">{books.map(b=><Card key={b.id} b={b}/>)}</div></Section><Section title="The Complete Collection" tint><p>All seven illustrated guides in one collection for {bundle.price}.</p><a className="btn" href={bundle.whopUrl}>Get all seven guides</a></Section></>}
 latest={null}
 news={null}/>;
function Library({initial}){
 const [q,setQ]=useState(''),[cat,setCat]=useState(initial||'');
 const found=books.filter(b=>(!cat||b.cat===cat||(b.also||[]).includes(cat))&&(b.title+b.short+catName(b.cat)).toLowerCase().includes(q.toLowerCase()));
 return <Section title="Explore ebooks"><div className="filters"><input type="search" placeholder="Search by title or topic" aria-label="Search ebooks" value={q} onChange={e=>setQ(e.target.value)}/><select aria-label="Category" value={cat} onChange={e=>setCat(e.target.value)}><option value="">All categories</option>{categories.map(([id,n])=><option key={id} value={id}>{n}</option>)}</select></div><div className="grid">{found.map(b=><Card key={b.id} b={b}/>)}</div>{!found.length&&<p>{cat&&!q?'No ebook in this category yet: coming soon.':'No ebooks match. Try another word or category.'}</p>}</Section>}
function Book({id}){
 const b=books.find(x=>x.id===id); if(!b)return <Section title="Ebook not found"><a className="link" href="#/ebooks">Browse all ebooks</a></Section>;
 return <><div className="w detail"><Cover b={b}/><div><small>{catName(b.cat)}</small><h1>{b.title}</h1><p><em>{b.subtitle}</em></p><p>{b.description}</p><p><b>{b.price||'Coming soon'}</b> · {b.format}{b.pages&&` · ${b.pages} pages`}</p><Buy b={b}/><p className="fine">{b.whopUrl?'Checkout and delivery are handled by Whop.':'Not on sale yet.'}</p><h3>What you will learn</h3><ul>{b.learn.map(x=><li key={x}>{x}</li>)}</ul><h3>Who it is for</h3><p>{b.audience}</p><h3>Chapters</h3><ol>{b.chapters.map(x=><li key={x}>{x}</li>)}</ol></div></div>
 <Section title="Related ebooks" tint><div className="grid">{books.filter(x=>x.id!==id).slice(0,3).map(x=><Card key={x.id} b={x}/>)}</div></Section></>}
const docs={
 privacy:['Privacy Policy','This site has no connected contact or newsletter form, so it does not collect form details. Whop processes purchases and accounts under its own privacy policy.'],
 terms:['Terms and Conditions','Our ebooks are licensed for your personal use. Do not copy, share or resell them without written permission. Purchases are processed through Whop.'],
 refunds:['Refund Policy','We have not published a separate refund window yet. Please check the terms shown on Whop before you buy.'],
 disclaimer:['Disclaimer','Our content is educational. It is not a substitute for professional medical, psychological or legal advice. If you are in danger or crisis, contact local emergency services or a qualified professional.'],
 copyright:['Copyright Notice','All text, design and publications © 2026 The People Manual. All rights reserved.'],
 faq:['Questions',"How do I buy? Choose an ebook and select Buy now to pay on Whop.\nHow do I receive it? Through your Whop account after payment.\nCan I get it again? Sign in to Whop with the account you bought with.\nCan I read on my phone? PDF ebooks open on most phones."]};
const Prose=({title,text})=><div className="w prose"><h1>{title}</h1>{text.split('\n').map(p=><p key={p}>{p}</p>)}</div>;
const Contact=()=><div className="w prose"><h1>Contact</h1><p>Our contact form is not connected yet. For an order, use the Whop account you bought with.</p>{site.email&&<p><a className="link" href={'mailto:'+site.email}>{site.email}</a></p>}<p><a className="link" href={site.libraryUrl}>The People Manual on Whop</a></p></div>;
const nav=[['','Home'],['ebooks','Explore Ebooks'],['categories','Categories'],['about','About Us'],['contact','Contact']];
export default function App(){
 const [hash,setHash]=useState(location.hash),[open,setOpen]=useState(false);
 useEffect(()=>{const f=()=>{setHash(location.hash);setOpen(false);scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);
 const [,page='',arg]=hash.split('/');
 const view=page==='ebooks'?<Library key={hash} initial={arg}/>:page==='book'?<Book id={arg}/>:page==='categories'?<Section title="Categories"><Cats/></Section>:page==='about'?<About/>:page==='contact'?<Contact/>:docs[page]?<Prose title={docs[page][0]} text={docs[page][1]}/>:<Home/>;
 return <><nav><div className="w row"><a className="brand" href="#/"><img src="/mark.png" alt=""/>The People Manual</a><button className="menu" aria-expanded={open} onClick={()=>setOpen(!open)}>Menu</button><div className={open?'links open':'links'}>{nav.map(([p,n])=><a key={n} href={'#/'+p} aria-current={page===p?'page':undefined}>{n}</a>)}<a href={site.libraryUrl}>My Library</a></div></div></nav>
 <main key={hash}>{view}</main>
 <Footer links={Object.entries(docs).map(([k,[n]])=>[k,n])}/></>}
