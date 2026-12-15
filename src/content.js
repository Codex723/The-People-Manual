// Fill these in. Empty values show an honest "not yet available" state.
export const site={email:'',formEndpoint:'',libraryUrl:'https://whop.com/the-people-manual/'};
export const categories=[
['relationships','Relationships & Dating','Trust, attraction and choosing well.'],
['marriage','Marriage & Intimacy','Partnership, commitment and closeness.'],
['family','Family & Parenting','Stronger bonds across generations.'],
['psychology','Human Psychology','Why people behave as they do.'],
['communication','Communication','Speaking clearly and listening well.'],
['growth','Personal Development','Self-awareness and lasting change.']];
// Real catalogue only. Empty categories show an honest coming-soon state.
export const books=[];

// Real book, in Relationships & Dating (replaces that sample). Add price and whopUrl when ready.
books.push({id:'relationships',cat:'relationships',format:'PDF',price:'$4.99',whopUrl:'https://whop.com/the-people-manual/understanding-attraction-dating-intimacy/',
title:'Understanding Attraction, Dating & Intimacy',
subtitle:'A practical, respectful guide to connection, communication, sexual wellbeing and mutual pleasure.',
short:'A short, respectful 17-page primer on attraction, dating, consent and closeness, for adults 18+.',
description:'A concise illustrated primer in 14 short sections — not a textbook. Practical guidance on getting to know someone, dating with intention, building emotional connection, and talking openly about boundaries and intimacy. Non-explicit, consent-first, and no outcomes are guaranteed.',
learn:['How to have better conversations in the talking stage','How consent and boundaries work in practice','Ways to keep a connection strong over time'],
audience:'Adults aged 18 and over who want healthier, more honest relationships.',
chapters:['Introduction','What Attraction Really Is','Understanding Yourself First','Communication That Builds Trust','Dating With Intention','Consent, Boundaries & Respect','Emotional Intimacy','Physical Intimacy','Your Body, Your Health','When Things Feel Difficult','Building a Lasting Relationship','Quick-Start Checklist','Glossary','Sources & Further Reading'],
pages:'17',cover:'/images/cover-attraction-dating-intimacy.jpg'});

// Real book, in Human Psychology (replaces that sample). Also listed under Communication and Personal Development.
books.push({id:'psychology',cat:'psychology',format:'PDF',price:'',whopUrl:'',
title:'The Art of Understanding People',
subtitle:'Human behaviour, emotional intelligence, communication and the psychology behind why people do what they do.',
short:'A guide to reading people, listening well and handling conflict and boundaries.',
description:'Replaces guesswork with understanding. Drawing on psychology research, it explains why people think and act differently, how to notice emotional signals, and how to communicate, build trust and set healthy boundaries.',
learn:['Why people behave as they do, and why snap judgements mislead','How to read emotions and what people do not say','How to listen, build trust and handle conflict and boundaries'],
audience:'Adults who want to understand others better, at work, at home and in friendships.',
chapters:['Why Understanding People Matters','Understanding Human Behaviour','Why People Think and Act Differently','Reading Emotions and Social Cues','Personality, Temperament and Individual Differences',"Understanding What People Don't Say",'Emotional Intelligence','The Psychology of Communication','Listening and Making People Feel Understood','Trust, Respect and Human Connection','Conflict, Misunderstandings and Difficult People','Boundaries and Emotional Manipulation','Becoming Better at Understanding Others','The 30-Day Human-Understanding Challenge','Glossary of Key Terms','References and Further Reading'],
pages:'68',cover:'/images/cover-art-of-understanding-people.jpg',also:['communication','growth']});
