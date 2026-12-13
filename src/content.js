// Fill these in. Empty values show an honest "not yet available" state.
export const site={email:'',formEndpoint:'',libraryUrl:'https://whop.com'};
export const categories=[
['relationships','Relationships & Dating','Trust, attraction and choosing well.'],
['marriage','Marriage & Intimacy','Partnership, commitment and closeness.'],
['family','Family & Parenting','Stronger bonds across generations.'],
['psychology','Human Psychology','Why people behave as they do.'],
['communication','Communication','Speaking clearly and listening well.'],
['growth','Personal Development','Self-awareness and lasting change.']];
// SAMPLE books: replace with your own. whopUrl = the Whop checkout link.
export const books=categories.map(([cat,name],i)=>({id:cat,cat,title:`Sample Title ${i+1}`,subtitle:'Your subtitle goes here',short:`A placeholder for your ${name.toLowerCase()} ebook.`,description:'Describe the problem this book helps with and how it helps.',learn:['First thing the reader will learn','Second thing','Third thing'],audience:'Describe who this book is for.',chapters:['Chapter one','Chapter two','Chapter three'],format:'PDF',pages:'',price:'',whopUrl:'',cover:''}));

// Real book, in Relationships & Dating (replaces that sample). Add price and whopUrl when ready.
Object.assign(books.find(b=>b.cat==='relationships'),{
title:'Understanding Attraction, Dating & Intimacy',
subtitle:'A practical, respectful guide to connection, communication, sexual wellbeing and mutual pleasure.',
short:'A respectful guide to attraction, dating, consent and closeness, for adults 18+.',
description:'Practical guidance on getting to know someone, dating with intention, building emotional connection, and talking openly about boundaries and intimacy.',
learn:['How to have better conversations in the talking stage','How consent and boundaries work in practice','Ways to keep a connection strong over time'],
audience:'Adults aged 18 and over who want healthier, more honest relationships.',
chapters:['Introduction','The Many Paths to Attraction','Beyond Assumptions','Conversation and the talking stage','Dating with intention','Emotional connection','Consent and boundaries','Moving toward physical intimacy','Knowing your body','Comfort, desire and pleasure','Relationship maintenance','Practical scripts and exercises','Glossary','Sources'],
pages:'17',cover:'/images/cover-attraction-dating-intimacy.jpg'});
