// The 18 exercises: L are locators, C are prompts, R are code reviews.
{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const SHOP=`<header><a class="MuiTypography-root mui-1ij5liq" href="/">Coffee &amp; Tea Co2</a><nav aria-label="Main"><a class="MuiButton-root mui-tg7f4w" href="/shop?type=coffee">Coffee</a> <a class="MuiButton-root mui-tg7f4w" href="/shop?type=tea">Tea</a></nav><a class="MuiIconButton-root mui-1slj329" aria-label="Basket, 2 items" href="/cart">Basket (2)</a></header><main><h1>Coffee and tea</h1><div role="group" aria-labelledby="_r_0_"><button class="MuiToggleButton-root mui-3mr6g6" type="button" value="all" aria-pressed="true">Everything</button><button class="MuiToggleButton-root mui-3mr6g6" type="button" value="coffee" aria-pressed="false">Coffee</button><button class="MuiToggleButton-root mui-3mr6g6" type="button" value="tea" aria-pressed="false">Tea</button></div><input id="_r_1_" class="MuiInputBase-input mui-t70pt9" type="search" placeholder="Search"><p class="MuiTypography-root mui-13z0p5n" role="status">3 products</p><div class="cards"><a class="MuiPaper-root mui-1kjuim0" href="/shop/first-light"><h3>First Light</h3><p>House blend</p><p>From £9.50</p></a><a class="MuiPaper-root mui-1kjuim0" href="/shop/yirga-bloom"><h3>Yirga Bloom</h3><p>Single origin</p><p>From £12.50</p></a><a class="MuiPaper-root mui-1kjuim0" href="/shop/builders-gold"><h3>Builder's Gold</h3><p>Black tea</p><p>From £7.00</p></a></div></main>`;
const line=(n,d,p)=>`<li class="MuiBox-root"><div><h2>${n}</h2><p>${d}</p></div><div role="group" aria-label="Quantity of ${n}"><button class="MuiIconButton-root mui-6f5as0" type="button" aria-label="One fewer" disabled>−</button><div aria-live="polite">1</div><button class="MuiIconButton-root mui-6f5as0" type="button" aria-label="One more">+</button></div><p>${p}</p><button class="MuiButton-root mui-19kmsfz" type="button" aria-label="Remove ${n}">Remove</button></li>`;
const tot=(a,b)=>`<div class="tot"><p class="mui-azgtms">${a}</p><p class="mui-68dzv0">${b}</p></div>`;
const CART=`<main><h1>Your basket</h1><ul>${line('First Light','250 g, Whole bean','£9.50')}${line("Builder's Gold",'100 g, Loose leaf','£7.00')}</ul>${tot('Subtotal','£16.50')}${tot('Delivery','£3.50')}${tot('Total','£20.00')}<a class="MuiButton-root mui-14wpm4s" href="/checkout">Check out</a></main>`;
const L=[
{p:SHOP,t:'The search box',a:"input[type='search']",h:'What kind of input is it? The type attribute says so, and it won’t change when the site is rebuilt.'},
{p:SHOP,t:'The line that says how many products there are',a:"[role='status']",h:'Look for its role. Roles describe what an element is for, so they tend to stay put.'},
{p:SHOP,t:'The Tea filter button, not the Tea link in the menu',a:"button[value='tea']",h:'Two things say “Tea”. Only one is a button, and it has a value.'},
{p:SHOP,t:'The basket link, whatever number is in it',a:"a[href='/cart']",h:'The label includes the number of items. What about the link’s address?'},
{p:SHOP,t:'Every product name, all three together',a:"a[href^='/shop/'] h3",h:'In CSS, ^= means “starts with”. Product links start with /shop/. The name is a heading inside.'},
{p:CART,t:'The plus button for Builder’s Gold only',a:`[aria-label="Quantity of Builder's Gold"] [aria-label='One more']`,h:'Both plus buttons have the same label, so start from the group around the right one. The apostrophe in the name means you need double quotes there.'},
{p:CART,t:'The button that removes First Light',a:"button[aria-label='Remove First Light']",h:'The visible word is the same on both buttons. The aria-label isn’t.'},
{p:CART,t:'The delivery amount, £3.50',x:1,a:"//p[normalize-space()='Delivery']/following-sibling::p",h:'CSS can’t search by text, so switch to XPath. Find the word “Delivery”, then move to its following-sibling.'}];
const C=[
{t:'A test for login',b:'Write a Selenium test for the login page.',o:[
['Use Java 17, JUnit and Selenium WebDriver, in the existing project below.',1,'Without it, Claude picks its own tools and structure.'],
['Please make it really high quality and professional.',0,'It sounds helpful, but nothing in it can be checked or acted on.'],
['Accounts are saved in the browser, and Selenium starts clean, so the test must sign up first.',1,'Claude can’t know this. Without it, the test logs in to an account that doesn’t exist.'],
['A wrong password should show exactly: That username and password don\'t match.',1,'This is the pass condition. Now the test can check something exact.'],
['You are the world’s best tester with 30 years of experience.',0,'Flattery doesn’t supply the missing facts about your site.']]},
{t:'A locator that works',b:'Give me the locator for the Add to basket button.',o:[
['Here is the button’s HTML, copied from the browser: …',1,'This matters most. Claude can’t see your page, so it would invent a locator.'],
['The price is part of the button text and changes with size and quantity.',1,'Otherwise you may get an exact text match that breaks when the price changes.'],
['It’s the big dark button on the right.',0,'Selenium doesn’t search by looks, and Claude can’t see it either.'],
['Don’t use the mui- classes, because they’re generated.',1,'This rules out locators that work today and break after an update.'],
['I need this as soon as possible.',0,'Urgency doesn’t change what the right locator is.']]},
{t:'Help with a failure',b:'My test is broken. Fix it.',o:[
['The full error is: NoSuchElementException … (pasted to the end)',1,'The error usually names the element and the line that failed.'],
['I expected 6 products after choosing Tea. The test stopped before reading the count.',1,'Expected against actual tells Claude what “broken” means.'],
['It worked yesterday and I haven’t changed anything.',0,'It’s natural to say, but it gives Claude nothing to look at. What did change, such as a version or the site?'],
['Here is the whole test method: …',1,'A diagnosis needs both the error and the code.'],
['Explain the cause before you change any code.',1,'You learn why it failed, and you can reject a fix that only hides it.']]},
{t:'Tests for the delivery charge',b:'Test the delivery charge.',o:[
['Delivery is £3.50 under £30 and free from £30 upwards.',1,'This is the rule being tested. Without it, Claude can only guess.'],
['Include a case at exactly £30.',1,'Mistakes hide at the edge of a rule.'],
['Write as many tests as you can.',0,'You’d get lots of near-identical tests that are slow to run and hard to read.'],
['Show me the cases in a table and wait for my approval before writing code.',1,'A wrong case is much easier to spot in a table than in Java.'],
['Make sure there are no mistakes.',0,'Claude can’t act on this. Asking for a table you can check does the job.']]}];
const R=[
{t:'Searching for a product',c:['driver.get(BASE_URL + "/shop");','WebElement search = wait.until(visibilityOfElementLocated(By.cssSelector("input[type=\'search\']")));','search.sendKeys("peach");','Thread.sleep(3000);','assertEquals("1 product", driver.findElement(By.cssSelector("[role=\'status\']")).getText());'],b:3,w:'A fixed pause is wasted time on a fast day and too short on a slow one. Wait for the thing you need instead.',q:'Replace the Thread.sleep with a WebDriverWait for the exact result text. Explain what it waits for.'},
{t:'Sorting by price',c:['driver.get(BASE_URL + "/shop");','WebElement box = wait.until(elementToBeClickable(By.cssSelector("[role=\'combobox\']")));','new Select(box).selectByVisibleText("Lowest price");','WebElement first = driver.findElement(By.cssSelector("a[href^=\'/shop/\'] h3"));','assertEquals("Mint Condition", first.getText());'],b:2,w:'Selenium’s Select class only works on a real <select> element. This dropdown is a styled <div>, so it has to be clicked open and then an option clicked.',q:'This dropdown is a div with role combobox, not a select. Here is its HTML, and the HTML of the open list. Rewrite this step.'},
{t:'Checking the basket total',c:['basketPage.open();','String subtotal = basketPage.subtotal();','String delivery = basketPage.delivery();','String total = basketPage.total();','assertEquals(basketPage.total(), total);'],b:4,w:'It compares the page with itself, so it passes even if the total is wrong. The expected amount has to come from you.',q:'Which of these assertions could never fail? Replace each one with an expected value I can work out by hand.'},
{t:'Adding First Light to the basket',c:['driver.get(BASE_URL + "/shop/first-light");','WebElement add = wait.until(elementToBeClickable(','    By.xpath("//button[normalize-space()=\'Add to basket, £9.50\']")));','add.click();','wait.until(visibilityOfElementLocated(By.cssSelector("[role=\'alert\']")));'],b:2,w:'The price is part of the locator, so any price change breaks the test before it checks anything. Match the start of the text with starts-with.',q:'Make this locator work whatever the price is, and explain the trade-off.'},
{t:'Logging in',c:['driver.get(BASE_URL + "/login");','loginPage.enterUsername("tester01"); // made by SignUpTest','loginPage.enterPassword("password123");','loginPage.submit();','wait.until(urlContains("/account"));'],b:1,w:'This relies on another test having run first. Accounts live in the browser and each test opens a clean one, so this user never exists here. Each test should make its own.',q:'Make this test independent. It should create its own account, log out, then log in.'},
{t:'Opening the basket',c:['driver.get(BASE_URL + "/shop");','WebElement basket = driver.findElement(By.cssSelector(".mui-1slj329"));','basket.click();','wait.until(urlContains("/cart"));','assertEquals("Your basket", driver.findElement(By.tagName("h1")).getText());'],b:1,w:'That class name is generated from the button’s styling, so a small design change can alter it. The link’s address is steadier: a[href=\'/cart\'].',q:'List every locator in this class that depends on a generated class or id, and suggest a steadier one for each. Ask me for any HTML you need.'}];
const KEY='selenium-practice-v1';let S={l:0,c:0,r:0,ld:[],cd:[],rd:[]};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
let doc,els,live;
const pips=(id,n,cur,done,go)=>{$(id).innerHTML=Array.from({length:n},(_,i)=>`<button data-i="${i}" class="${done.includes(i)?'done':''}" ${i===cur?'aria-current="true"':''} aria-label="Exercise ${i+1}${done.includes(i)?', done':''}">${i+1}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(b)go(+b.dataset.i)}};
const score=()=>{$('score').textContent=`${S.ld.length+S.cd.length+S.rd.length} of ${L.length+C.length+R.length} exercises done`};
const find=(q,x)=>{if(!x)return [...doc.body.querySelectorAll(q)];const r=doc.evaluate(q,doc,null,7,null),o=[];for(let i=0;i<r.snapshotLength;i++){const n=r.snapshotItem(i);if(n.nodeType!==1)throw Error('element');if(els.includes(n))o.push(n)}return o};
const source=()=>{const out=[],tag=e=>'<'+e.localName+[...e.attributes].map(a=>` ${a.name}`+(a.value?(a.value.includes('"')?`='${a.value}'`:`="${a.value}"`):'')).join('')+'>',walk=(e,d)=>{const i=els.indexOf(e),pad='  '.repeat(d),kids=[...e.children];if(!kids.length)out.push([i,pad+tag(e)+e.textContent+(e.localName==='input'?'':`</${e.localName}>`)]);else{out.push([i,pad+tag(e)]);kids.forEach(k=>walk(k,d+1));out.push([-1,pad+`</${e.localName}>`])}};[...doc.body.children].forEach(e=>walk(e,0));$('src').innerHTML=out.map(([i,s])=>`<div data-n="${i}">${esc(s)}</div>`).join('')};
const risk=q=>/mui/i.test(q)?'It uses a Mui class. Those are generated for styling and can change when the site is rebuilt.':/_[rR]_/.test(q)?'It uses a generated id. The real shop gives this element a different id in different builds.':/^\/html/.test(q)?'It spells out the whole path from the top, so any layout change breaks it.':/nth-|first-child|last-child|\[\s*(\d+|last\(\)|position)/.test(q)?'It depends on position. Adding or reordering an item would point it at the wrong thing.':/\d+ (items|products)|£/.test(q)?'It includes a number that changes as the shop is used.':'';
const show=(hits)=>{live.forEach(e=>e.classList.remove('hit'));const n=hits.map(h=>els.indexOf(h));n.forEach(i=>live[i].classList.add('hit'));let first;$('src').querySelectorAll('div').forEach(d=>{const on=n.includes(+d.dataset.n);d.classList.toggle('hl',on);if(on&&!first)first=d});if(first)$('src').scrollTop=first.offsetTop-$('src').offsetTop-60};
function test(){const e=L[S.l],q=$('loc').value.trim();if(/^\(?\.?\//.test(q))$('kxp').checked=true;const x=$('kxp').checked;
$('java').textContent=`driver.findElement${S.l===4?'s':''}(By.${x?'xpath':'cssSelector'}("${q.replace(/\\/g,'\\\\').replace(/"/g,'\\"')}"));`;
if(!q){show([]);$('lsay').innerHTML='';return}
let h;try{h=find(q,x)}catch{show([]);$('lsay').innerHTML='<p><b class="no">Not a valid locator yet.</b> Check for a missing bracket or quote, or the wrong locator type.</p>';return}
show(h);const want=find(e.a,e.x),same=h.length===want.length&&h.every(n=>want.includes(n)),w=risk(q);let m;
if(!h.length)m='<b class="no">No matches.</b> Selenium would throw NoSuchElementException here.';
else if(!same&&want.every(n=>h.includes(n)))m=`<b class="no">Too broad: ${h.length} matches.</b> Your target is in there, but findElement would take the first one.`;
else if(!same)m=`<b class="no">${h.length===1?'1 match, but not the right one':h.length+' matches, but not the right ones'}.</b>`;
else if(w)m='<b class="no">It works today, but it’s fragile.</b> '+w+' Can you find a steadier one?';
else{m='<b class="ok">That’s it.</b> It matches exactly what you need, and nothing in it is likely to change by accident.';if(!S.ld.includes(S.l)){S.ld.push(S.l);save()}}
$('lsay').innerHTML=`<p>${m}</p>`;pips('p1',L.length,S.l,S.ld,loc);score()}
function loc(i){S.l=i;save();const e=L[i];doc=new DOMParser().parseFromString('<!DOCTYPE html><body>'+e.p,'text/html');els=[...doc.body.querySelectorAll('*')];$('stage').innerHTML=e.p;live=[...$('stage').querySelectorAll('*')];source();$('ltask').textContent=e.t;$('loc').value='';$('kcss').checked=true;pips('p1',L.length,i,S.ld,loc);test();score()}
$('loc').oninput=test;$('kcss').onchange=$('kxp').onchange=test;
$('lhint').onclick=()=>{$('lsay').innerHTML=`<p><b>Hint.</b> ${esc(L[S.l].h)}</p>`};
$('lans').onclick=()=>{$('lsay').innerHTML=`<p><b>One good answer</b></p><p><code>${esc(L[S.l].a)}</code></p><p>Type it in yourself and watch what lights up as you go.</p>`};
$('lnext').onclick=()=>loc((S.l+1)%L.length);
const build=()=>{const c=C[S.c];$('built').textContent=[c.b,...c.o.filter((_,i)=>$('o'+i).checked).map(o=>o[0])].join('\n\n')};
function cl(i){S.c=i;save();const c=C[i];$('ctask').textContent=c.t;$('copts').innerHTML=c.o.map((o,j)=>`<label class="opt"><input type="checkbox" id="o${j}"><span>${esc(o[0])}<small id="w${j}"></small></span></label>`).join('');$('csay').innerHTML='';build();pips('p2',C.length,i,S.cd,cl);score()}
$('copts').onchange=()=>{C[S.c].o.forEach((_,j)=>$('w'+j).textContent='');$('csay').innerHTML='';build()};
$('ccheck').onclick=()=>{const c=C[S.c];let bad=0,missed=0;c.o.forEach((o,j)=>{const on=$('o'+j).checked,w=$('w'+j);if(on){w.textContent=(o[1]?'Useful. ':'Not needed. ')+o[2];w.style.color=o[1]?'var(--ok)':'var(--no)';if(!o[1])bad++}else if(o[1])missed++});
if(!bad&&!missed){if(!S.cd.includes(S.c)){S.cd.push(S.c);save()}$('csay').innerHTML='<p><b class="ok">Strong prompt.</b> Every line changes what Claude would do, and nothing is padding.</p>'}
else $('csay').innerHTML=`<p><b class="no">Nearly there.</b> ${missed?`${missed} useful ${missed===1?'line is':'lines are'} still missing. What would Claude have to guess? `:''}${bad?`${bad} ${bad===1?'line isn’t':'lines aren’t'} adding anything.`:''}</p>`;
pips('p2',C.length,S.c,S.cd,cl);score()};
$('cnext').onclick=()=>cl((S.c+1)%C.length);
function rv(i){S.r=i;save();const r=R[i];$('rtask').textContent=r.t;$('rcode').innerHTML=r.c.map((s,j)=>`<button data-j="${j}">${esc(s)}</button>`).join('');$('rsay').innerHTML='';pips('p3',R.length,i,S.rd,rv);score()}
$('rcode').onclick=e=>{const b=e.target.closest('button');if(!b)return;const r=R[S.r];if(+b.dataset.j===r.b){b.classList.add('hitl');if(!S.rd.includes(S.r)){S.rd.push(S.r);save()}$('rsay').innerHTML=`<p><b class="ok">That’s the one.</b> ${esc(r.w)}</p><p><b>What to ask Claude next:</b> “${esc(r.q)}”</p>`;pips('p3',R.length,S.r,S.rd,rv);score()}else{b.classList.add('miss');$('rsay').innerHTML='<p><b class="no">That line is fine.</b> Which one would pass when it shouldn’t, or break when nothing is wrong?</p>'}};
$('rnext').onclick=()=>rv((S.r+1)%R.length);
$('reset').onclick=()=>{S={l:0,c:0,r:0,ld:[],cd:[],rd:[]};save();loc(0);cl(0);rv(0)};
const start=()=>{let v;try{v=JSON.parse(localStorage.getItem(KEY))}catch{}if(v&&Array.isArray(v.ld)&&Array.isArray(v.cd)&&Array.isArray(v.rd)&&L[v.l]&&C[v.c]&&R[v.r])S=v;loc(S.l);cl(S.c);rv(S.r);};
start();
}
