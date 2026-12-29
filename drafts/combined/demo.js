const $=id=>document.getElementById(id),log=$('log'),opts=$('opts'),owner=$('owner'),acts=$('acts');
let data={};
const trades={
 detail:{name:'Northline Detail Co.',ask:'What do you drive?',key:'Vehicle',sizes:[['Sedan',0],['SUV',30],['Truck',50]],need:'What does it need?',jobs:[['Full detail',180],['Interior only',100],['Ceramic coating',450]],extra:['Any pet hair to remove?',30],see:'when we see the car',quote:['full detail for your SUV','Full detail',210,'detail quote'],ago:'3 months',back:'Time for another detail?'},
 clean:{name:'Brightside Cleaning Co.',ask:'How big is your home?',key:'Home',sizes:[['1-2 bedrooms',0],['3 bedrooms',40],['4+ bedrooms',80]],need:'What kind of clean?',jobs:[['Standard clean',140],['Deep clean',220],['Move-out clean',280]],extra:['Any pets at home?',20],see:'when we see the home',quote:['deep clean for your 3-bedroom home','Deep clean',260,'cleaning quote'],ago:'6 weeks',back:'Time for another cleaning?'},
 lawn:{name:'Greenway Lawn Care',ask:'How big is your yard?',key:'Yard',sizes:[['Small',0],['Medium',15],['Large',35]],need:'What does it need?',jobs:[['Mowing',45],['Yard cleanup',120],['Fresh mulch',180]],extra:['Is the grass overgrown?',30],see:'when we see the yard',quote:['cleanup for your large yard','Yard cleanup',155,'yard quote'],ago:'1 month',back:'Time for another mow?'},
 barber:{name:'Westside Barbershop',ask:'Who do you want to see?',key:'Barber',sizes:[['Marcus',0],['Dee',0],['No preference',0]],need:'What are you getting?',jobs:[['Haircut',30],['Cut and beard',45],['Beard trim',18]],extra:['Add a hot towel?',8],see:'when you are in the chair',quote:['haircuts for your wedding party of 5','Group haircuts',150,'group quote'],ago:'5 weeks',back:'Time for a fresh cut?'}
};
let trade='detail';
const T=()=>trades[trade];
function el(tag,text,cls){const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e}
function say(t,cls){log.appendChild(el('div',t,'m '+(cls||'')));log.scrollTop=log.scrollHeight}
function did(t){acts.appendChild(el('li',t))}
function card(changes){Object.assign(data,changes);$('card').replaceChildren(...Object.entries(data).map(([k,v])=>{const r=el('div','');r.append(el('dt',k),el('dd',v));return r}))}
function btn(label,fn){const b=el('button',label);b.type='button';b.onclick=fn;return b}
function ask(list){opts.replaceChildren(...list.map(([l,fn,quiet])=>btn(l,()=>{if(!quiet)say(l,'me');opts.replaceChildren();fn(l)})))}
function ownerAsk(text,label,fn){opts.replaceChildren();owner.replaceChildren(el('p',text),btn(label,()=>{owner.replaceChildren();fn()}))}
function end(){ask([['Start over',()=>run(current),true]])}
function stop(){say("You're unsubscribed. No more messages.");card({Status:'Opted out'});did('Removed from all messages');end()}
function handoff(why){say("I'll have the owner reply to you personally.");card({Status:'Needs you'});did('Passed to owner: '+why);end()}
function times(){say('Which time works?');ask([['Tuesday 10 AM',book],['Friday 2 PM',book],['Neither works',()=>handoff('wants another time')]])}
function book(t){say("You're booked for "+t+".");card({Status:'Booked',Time:t});did('Added to calendar');ask([['Skip to the day before',()=>remind(t),true]])}
function remind(t){say('Reminder: see you '+t+'. Can you make it?');did('Reminder sent');ask([['Confirm',()=>{say('Perfect, see you then.');card({Status:'Confirmed'});did('Customer confirmed');ask([['Skip to after the visit',review,true]])}],['Reschedule',()=>{did('Old time released');times()}]])}
function review(){say("Thanks for choosing us. Would you leave us an honest review?");card({Status:'Completed'});did('Review request sent');end()}
function missed(){const t=T();say('Missed call','sys');say("Sorry we missed you, this is "+t.name+"'s automated assistant. Want help by text?");card({Status:'New lead',Source:'Missed call'});did('Call missed, text offered');
 ask([['Yes, please',()=>{say(t.ask);ask(t.sizes.map(([v,x])=>[v,()=>service(v,x)]))}],['No thanks',stop]])}
function service(v,extra){const t=T();card({[t.key]:v});say(t.need);ask(t.jobs.map(([j,base])=>[j,()=>{card({Service:j});say(t.extra[0]);ask([['Yes',()=>price(base+extra+t.extra[1])],['No',()=>price(base+extra)]])}]))}
function price(n){card({Estimate:'$'+n+' (sample)'});did('Estimate built from owner price list');say('Your estimate is $'+n+'. The final price is confirmed '+T().see+'.');times()}
function quote(){const t=T(),[what,job,n,label]=t.quote;say(t.name+' quote: '+what+', $'+n+'.','sys');card({Status:'Quote sent',Service:job,Estimate:'$'+n+' (sample)'});did('Quote sent');
 const msg='Hi, any questions about your $'+n+' '+label+'? Reply STOP to opt out.';
 ask([['Skip 2 days with no reply',()=>ownerAsk('Draft: "'+msg+'"','Approve and send',()=>{say(msg);card({Status:'Followed up'});did('Owner approved follow-up');ask([["Let's book it",times],["That's too high",()=>handoff('price concern')],['STOP',stop]])}),true]])}
function back(){const t=T(),msg=t.back+' We have openings this week. Reply STOP to opt out.';say(t.ago+' since the last visit','sys');card({Status:'Due again','Last visit':t.ago+' ago','Text permission':'Yes'});did('Opted-in customer is due');
 ownerAsk('Draft: "'+msg+'"','Approve and send',()=>{say(msg);did('Owner approved message');ask([['Yes, book me',times],['Not right now',()=>{say('No problem. See you next time.');card({Status:'Not now'});end()}],['STOP',stop]])})}
const flows={call:missed,quote:quote,back:back};let current='call';
function run(k){current=k;data={};log.replaceChildren();opts.replaceChildren();owner.replaceChildren();acts.replaceChildren();document.querySelectorAll('[data-s]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===k));flows[k]()}
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>run(b.dataset.s));
function pick(k){trade=k;$('biz').textContent=T().name;document.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===k));run(current)}
document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>pick(b.dataset.t));
pick('detail');
