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
description:'A concise illustrated primer in 14 short sections: not a textbook. Practical guidance on getting to know someone, dating with intention, building emotional connection, and talking openly about boundaries and intimacy. Non-explicit, consent-first, and no outcomes are guaranteed.',
learn:['How to have better conversations in the talking stage','How consent and boundaries work in practice','Ways to keep a connection strong over time'],
audience:'Adults aged 18 and over who want healthier, more honest relationships.',
chapters:['Introduction','What Attraction Really Is','Understanding Yourself First','Communication That Builds Trust','Dating With Intention','Consent, Boundaries & Respect','Emotional Intimacy','Physical Intimacy','Your Body, Your Health','When Things Feel Difficult','Building a Lasting Relationship','Quick-Start Checklist','Glossary','Sources & Further Reading'],
pages:'17',cover:'/images/cover-attraction-dating-intimacy.jpg'});

// Real book, in Human Psychology (replaces that sample). Also listed under Communication and Personal Development.
books.push({id:'psychology',cat:'psychology',format:'PDF',price:'$4.99',whopUrl:'https://whop.com/the-people-manual/the-art-of-understanding-people/',
title:'The Art of Understanding People',
subtitle:'Human behaviour, emotional intelligence, communication and the psychology behind why people do what they do.',
short:'A guide to reading people, listening well and handling conflict and boundaries.',
description:'Replaces guesswork with understanding. Drawing on psychology research, it explains why people think and act differently, how to notice emotional signals, and how to communicate, build trust and set healthy boundaries.',
learn:['Why people behave as they do, and why snap judgements mislead','How to read emotions and what people do not say','How to listen, build trust and handle conflict and boundaries'],
audience:'Adults who want to understand others better, at work, at home and in friendships.',
chapters:['Why Understanding People Matters','Understanding Human Behaviour','Why People Think and Act Differently','Reading Emotions and Social Cues','Personality, Temperament and Individual Differences',"Understanding What People Don't Say",'Emotional Intelligence','The Psychology of Communication','Listening and Making People Feel Understood','Trust, Respect and Human Connection','Conflict, Misunderstandings and Difficult People','Boundaries and Emotional Manipulation','Becoming Better at Understanding Others','The 30-Day Human-Understanding Challenge','Glossary of Key Terms','References and Further Reading'],
pages:'68',cover:'/images/cover-art-of-understanding-people.jpg',also:['communication','growth']});

// Real book, in Family & Parenting.
books.push({id:'family',cat:'family',format:'PDF',price:'$4.99',whopUrl:'https://whop.com/the-people-manual/understanding-family-parenting/',
title:'Understanding Family & Parenting',
subtitle:'A practical, respectful guide to stronger bonds across generations: connection, boundaries, communication and care at every age.',
short:'Connection, listening, boundaries, routines and repair in family life, at every age.',
description:'A general educational guide exploring belonging, attachment, listening, boundaries, siblings, teenagers, grandparents, routines, screens, money and hard seasons, with examples, scripts and small exercises to adapt for your home. There is no single correct way to parent, and no approach is guaranteed to work for every family. The images are AI-generated editorial illustrations, not real photography.',
learn:['How connection and listening are built in ordinary moments','How to hold boundaries with warmth and guide behaviour without fear','Practical ways to handle conflict, repair and hard seasons'],
audience:'Parents, carers, grandparents and other adults in family life.',
chapters:['What Family Means','Attachment and Connection','Listening First','Everyday Rituals','Boundaries With Warmth','Guiding Behaviour Without Fear','Siblings and Differences','Teenagers: Letting Go, Staying Close','Grandparents and Elders','Conflict and Repair','Routines, Screens, Money and Hard Seasons','Practical Scripts, Scenarios and Exercises','Glossary','Sources & Further Reading'],
pages:'63',cover:'/images/cover-family-parenting.jpg'});

// Real book, in Communication.
books.push({id:'communication',cat:'communication',format:'PDF',price:'$4.99',whopUrl:'https://whop.com/the-people-manual/understanding-communication/',
title:'Understanding Communication',
subtitle:'Practical speaking, writing and difficult-conversation scripts for real situations.',
short:'Structures and example words for emails, calls, meetings, interviews and awkward conversations.',
description:'A practical skills manual about the words you choose and the order you put them in: opening a call, ordering an email, making a request, giving clear instructions, introducing yourself, delivering bad news and speaking to a group. Every script is a starting shape to adapt in your own voice, and no script can promise how a conversation will go. The editorial-style images were generated with artificial intelligence and do not show real people.',
learn:['How to put what you say or write in a clear order','Example words for requests, apologies, bad news and interviews','How to check that both people understood the same thing'],
audience:'Adults who want to be understood clearly and respectfully, at work and in everyday life.',
chapters:['Speaking Clearly in Real Situations','Putting What You Say in Order','Emails and Messages That Land','Phone and Video Calls Without the Awkwardness','Asking for Things and Everyday Negotiation','Giving Instructions and Teaching Something Well','Meetings and Presentations That Land','Apologising and Delivering Bad News','Introductions and Interviews','Speaking to a Group When Nerves Show Up','Digital Etiquette: Chats, Groups and Social Spaces','Practical Scripts, Scenarios and Exercises','Glossary','Sources & Further Reading'],
pages:'69',cover:'/images/cover-communication.jpg'});

// Real book, in Personal Development.
books.push({id:'growth',cat:'growth',format:'PDF',price:'$4.99',whopUrl:'https://whop.com/the-people-manual/understanding-personal-development/',
title:'Understanding Personal Development',
subtitle:'A practical guide to goals, habits, time and systems that fit real life.',
short:'Goals, habits, weekly planning, learning, energy and reviews: systems, not a new personality.',
description:'A general educational guide to the calendars, cues, lists, rooms and routines that quietly decide how a week goes. Set a direction for a season, design habits that last, plan weeks in blocks, arrange your environment, learn a skill, organise work and money basics, look after energy and review the evidence. There are no guarantees and no ideal routine to copy. The editorial images are AI-generated illustrations, not photographs.',
learn:['How to set a direction and design habits that fit a difficult week','How to plan time, attention and your environment','How to track progress, review evidence and restart after setbacks'],
audience:'Adults who want kinder, practical systems for goals, habits and time.',
chapters:['Goals and Direction','Habits That Last','Time and Attention Systems','Planning Your Week','Designing Your Environment','Learning New Skills','Work and Money Basics','Body Basics and Energy','Identity and Standards','Tracking Progress and Reviews','Setbacks and Restarting','Practical Plans and Exercises','Glossary','Sources & Further Reading'],
pages:'65',cover:'/images/cover-personal-development.jpg'});

books.push({id:'boundaries-without-guilt',cat:'growth',format:'PDF',price:'$4.99',whopUrl:'https://whop.com/the-people-manual/boundaries-without-guilt-8b/',
title:'Boundaries Without Guilt',
subtitle:'Say no clearly, protect your time and energy, and handle pushback without war.',
short:'Practical boundaries at work, with family and in relationships, with scripts for hard moments.',
description:'A practical illustrated guide to why saying yes is costing you, the guilt trap, boundaries at work and with difficult bosses, family boundaries without war, boundaries in relationships, saying no clearly, and what to do when people push back. Includes scripts for hard moments, rest and privacy, repair after conflict, and a boundary toolkit.',
learn:['Why saying yes is costing you and how the guilt trap works','Boundaries at work, with family and in relationships','Scripts for saying no clearly and handling pushback'],
audience:'Adults who want to protect their time and energy without damaging the relationships that matter.',
chapters:['Why saying yes is costing you','The guilt trap','Boundaries at work','Difficult bosses and coworkers','Family boundaries without war','Boundaries in relationships','Saying no clearly','When people push back','Scripts for hard moments','Rest, privacy and your phone','Repair after conflict','Your boundary toolkit'],
pages:'52',cover:'/images/cover-boundaries-without-guilt-v2.svg',also:['communication','psychology']});

books.push({id:'marriage-without-resentment',cat:'marriage',format:'PDF',price:'$4.99',whopUrl:'https://whop.com/the-people-manual/marriage-without-resentment/',
title:'Marriage Without Resentment',
subtitle:'Why couples drift, how silent scorekeeping starts, and how to talk again without making your partner the enemy.',
short:'Why closeness fades, silent scorekeeping, unequal effort, desire differences and repair, with scripts for hard talks.',
description:'A practical illustrated guide for married and long-term couples who still care about each other but feel distant, keep silent score, or keep having the same fight. It covers why closeness fades, unequal effort, intimacy after stress and kids, desire differences, daily rituals and repair without a fight, with scripts for hard talks and a 30-day practice. Educational guide, not therapy, and no outcomes are guaranteed.',
learn:['How resentment and silent scorekeeping quietly build','How to share effort fairly and talk about desire differences','Scripts for hard talks, repair and a 30-day practice'],
audience:'Married and long-term couples who want practical ways back to closeness.',
chapters:['Why this book','How to use this book','Why closeness fades','Silent scorekeeping','Unequal effort','Intimacy after stress and kids','Desire differences','Daily rituals','Repair without a fight','Scripts for hard talks','A 30-day practice','A last word'],
pages:'33',cover:'/images/cover-marriage-without-resentment.svg',also:['relationships','communication']});
export const bundle={title:'The People Manual: The Complete Collection',guides:7,price:'$19.99',copy:'All seven illustrated guides in one collection.',whopUrl:'https://whop.com/the-people-manual/people-manual-complete-collection/'};
