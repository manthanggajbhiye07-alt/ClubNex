const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const hash=s=>{let h=5381;for(const c of s)h=((h<<5)+h+c.charCodeAt(0))|0;return String(h)};

const day=n=>{const d=new Date();d.setDate(d.getDate()+n);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`},fd=d=>new Date(d+'T00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});

const C=[['dance','Dance Club','Performing Arts','#db2777','💃','Classical, contemporary and hip-hop crews performing across campus.'],['music','Music Club','Performing Arts','#7c3aed','🎸','Bands, solo artists and choir — jam sessions, auditions and concerts.'],['coding','Coding & Technology Club','Technology','#2563eb','💻','Hackathons, workshops and open-source projects for builders.'],['photo','Photography Club','Creative','#0d9488','📷','Photo walks, editing labs and exhibitions capturing campus life.'],['sports','Sports Club','Sports','#ea580c','🏏','Teams, tournaments and fitness for every skill level.'],['art','Art & Design Club','Creative','#e11d48','🎨','Murals, posters, UI design and craft studios.'],['drama','Drama & Theatre Club','Performing Arts','#9333ea','🎭','Street plays, stage productions and improv nights.'],['lit','Literary & Debate Club','Academic','#4f46e5','📚','Debates, MUNs, poetry slams and book circles.'],['culture','Cultural Club','Culture','#d97706','🪔','Festivals, heritage events and inter-college fests.'],['ent','Entrepreneurship Club','Business','#0891b2','🚀','Pitch nights, mentoring and startup bootcamps.'],['nova','Club Nova','Environment','#16a34a','🌱','A community for eco-friendly living, water conservation, electricity saving and waste reduction.']].map(([id,name,cat,color,icon,desc],i)=>({id,name,cat,color,icon,desc,i}));

C.find(c=>c.id==='nova').mission='Club Nova is a community-driven initiative dedicated to environmental conservation and promoting sustainable, eco-friendly living. Through hands-on campaigns like tree plantation drives, we actively work to restore green cover and protect local ecosystems. Our members champion everyday sustainability by leading awareness initiatives on electricity saving, water conservation, and waste reduction. By turning small, conscious habits into collective action, we strive to lower our environmental footprint. Join Club Nova as we collaborate to build a cleaner, greener, and more sustainable future for everyone.';

const NM=['Aarav Mehta','Diya Kulkarni','Rohan Desai','Sneha Patil','Kabir Shaikh','Isha Joshi','Vihaan Rao','Meera Nair','Arjun Pawar','Tanvi More','Zoya Khan','Neel Gupta'],ROLES=['President','Vice-President','Secretary','Core Team Member','Core Team Member'];

const team=c=>ROLES.map((r,k)=>({r,n:NM[(c.i*5+k*3)%12]})).concat([{r:'Faculty Coordinator',n:'[Faculty Coordinator]'}]);

const seed=()=>({apps:[],regs:[],me:null,cl:{},users:[{email:'student@demo.edu',pw:hash('demo1234'),name:'Demo Student',role:'student'},{email:'admin@demo.edu',pw:hash('admin1234'),name:'College Admin',role:'college'},{email:'dance@demo.edu',pw:hash('dance1234'),name:'Dance Club Admin',role:'club',club:'dance'}],

events:[['e1','dance','Freestyle Dance Auditions',3,'4:00 PM','Main Auditorium','Auditions','Show your moves — solo or group. All styles welcome.'],['e2','coding','24-Hour Campus Hackathon',6,'9:00 AM','Computer Lab 2','Competition','Build, break and demo with mentors from industry.'],['e3','photo','Sunrise Photo Walk',2,'6:00 AM','Campus Lake','Workshop','Golden-hour shooting tips and a mini contest.'],['e4','music','Open Mic Night',9,'6:30 PM','Amphitheatre','Festival','Sing, strum or spit bars. Sign up on the day.'],['e5','ent','Startup Pitch Night',12,'5:00 PM','Seminar Hall','Competition','Pitch to a panel of sample judges and win seed prizes.'],['e6','drama','Street Play: Voices',15,'3:00 PM','Quadrangle','Festival','An original street play on campus life.'],['e7','lit','Inter-Department Debate',18,'2:00 PM','Room 204','Competition','Motion announced 24 hours before.'],['e8','sports','Annual Sports Meet Briefing',5,'1:00 PM','Sports Ground','Meeting','Team selection and schedule briefing.']].map(([id,club,title,d,time,venue,cat,desc])=>({id,club,title,date:day(d),time,venue,cat,desc})),

news:[{id:'n1',club:'all',type:'Notice',title:'Club registrations open for the semester',body:'All students may apply to up to three clubs.',date:day(-2),by:'College Admin'},{id:'n2',club:'dance',type:'Audition',title:'Dance auditions this week',body:'Bring comfortable clothes and a 1-minute routine.',date:day(-1),by:'Dance Club'},{id:'n3',club:'coding',type:'Deadline',title:'Hackathon team registration closes soon',body:'Teams of 2–4. Register before the deadline.',date:day(-3),by:'Coding & Technology Club'},{id:'n4',club:'all',type:'Meeting',title:'Club heads meeting',body:'Monthly sync in the Seminar Hall (sample).',date:day(-5),by:'College Admin'}]});

let S;try{S=JSON.parse(localStorage.getItem('cc1'))}catch(e){}S=S||seed();

const save=()=>{try{localStorage.setItem('cc1',JSON.stringify(S))}catch(e){}};

const cl=id=>C.find(c=>c.id==id),me=()=>S.me&&S.users.find(u=>u.email==S.me),isAd=u=>u&&u.role!='student';

const toast=m=>{const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>t.style.display='none',2800)};

const cv=(c,h)=>`<div class="cv" style="height:${h||150}px;background:linear-gradient(135deg,${c.color},#1e1b4b)" role="img" aria-label="${esc(c.name)} cover (sample art)">${c.icon}</div>`;

const av=n=>`<div class="av" style="background:hsl(${hash(n)%360},55%,45%)">${esc(n.replace(/[\\[\\]]/g,'').split(' ').map(x=>x[0]).join('').slice(0,2))}</div>`;

const clubCard=c=>`<article class="card">${cv(c)}<div class="pad"><span class="tag">${c.cat}</span><h3 style="margin-top:8px">${esc(c.name)}</h3><p class="mut" style="font-size:14px">${esc((S.cl[c.id]||{}).desc||c.desc)}</p><div class="row"><a class="b o s" href="#/club/${c.id}">View Details</a><a class="b s" href="#/join/${c.id}">Join Club</a></div></div></article>`;
const featuredClubCard=c=>`<article class="card featured-club-card"><div class="featured-club-cover" style="--club-color:${c.color}"><span class="featured-label">✦ FEATURED COMMUNITY</span><span class="featured-club-icon">${c.icon}</span><span class="featured-club-orbit"></span></div><div class="pad featured-club-body"><span class="tag">${esc(c.cat)}</span><h3>${esc(c.name)}</h3><p class="mut">${esc((S.cl[c.id]||{}).desc||c.desc)}</p><div class="featured-club-actions"><a class="b o s" href="#/club/${c.id}">Explore club ↗</a><a class="b s" href="#/join/${c.id}">Join</a></div></div></article>`;

const evCard=e=>{const c=cl(e.club);return `<article class="card"><div style="height:8px;background:${c.color}"></div><div class="pad"><span class="tag">${esc(e.cat)}</span><h3 style="margin-top:8px">${esc(e.title)}</h3><p class="mut" style="font-size:13px">📅 ${fd(e.date)} · ${esc(e.time)}<br>📍 ${esc(e.venue)}<br>👥 ${esc(c.name)}</p><p style="font-size:14px">${esc(e.desc)}</p><button class="b s c" onclick="regDlg('${e.id}')">Register</button></div></article>`};

const up=()=>S.events.filter(e=>e.date>=day(0)).sort((a,b)=>a.date.localeCompare(b.date));

const NAV=[['','Home'],['clubs','Explore Clubs'],['events','Events'],['news','Announcements'],['about','About']];

function home(){
  const featured=[C[2],C[0],C[1],C.find(c=>c.id==='nova')];
  const nextEvents=up().slice(0,3);
  return `
  <div class="home-hero">
    <div class="w home-hero-grid">
      <div class="home-copy">
        <span class="home-eyebrow"><span class="pulse-dot"></span> THE CAMPUS COMMUNITY HUB</span>
        <p class="home-college">D. Y. Patil College of Engineering and Innovation, Talegaon</p>
        <h1>Make campus life <span>count.</span></h1>
        <p class="home-lead">Find your community, discover what’s happening, and take part in the experiences that make college unforgettable.</p>
        <div class="row home-actions">
          <a class="b home-primary" href="#/clubs">Explore communities <span aria-hidden="true">↗</span></a>
          <a class="b o" href="#/events">Discover events</a>
        </div>
        <div class="home-proof"><span>✦</span> One place for clubs, events and applications</div>
      </div>
      <div class="home-art" aria-label="Explore creative, technology, photography and performing arts communities">
        <div class="art-orbit orbit-one"></div><div class="art-orbit orbit-two"></div>
        <div class="art-tile art-dance">💃<span>Perform</span></div>
        <div class="art-tile art-code">⌘<span>Build</span></div>
        <div class="art-tile art-photo">📷<span>Capture</span></div>
        <div class="art-tile art-drama">🎭<span>Create</span></div>
        <div class="art-center"><img class="art-center-logo" src="ClubNex-logo-icon.png" alt="ClubNex infinity mark"><small>CLUBNEX</small></div>
      </div>
    </div>
    <div class="hero-bottom-glow"></div>
  </div>

  <section class="home-pillars-section">
    <div class="w">
      <div class="home-section-kicker">YOUR CAMPUS, CONNECTED</div>
      <div class="home-pillars">
        <article class="pillar-card"><span class="pillar-icon">✦</span><div><h3>Find your people</h3><p>Explore communities built around your interests.</p></div><span class="pillar-arrow">↗</span></article>
        <article class="pillar-card"><span class="pillar-icon">▦</span><div><h3>Stay in the loop</h3><p>Discover activities, events and announcements.</p></div><span class="pillar-arrow">↗</span></article>
        <article class="pillar-card"><span class="pillar-icon">✓</span><div><h3>Make your move</h3><p>Apply to join and follow your application status.</p></div><span class="pillar-arrow">↗</span></article>
      </div>
    </div>
  </section>

  <section class="home-section">
    <div class="w">
      <div class="home-section-head"><div><div class="home-section-kicker">FIND YOUR COMMUNITY</div><h2>There’s a place for <span>your passion.</span></h2><p class="mut">Start with an interest. Find a community that helps you grow.</p></div><a class="b o s" href="#/clubs">Explore all clubs ↗</a></div>
      <div class="g home-featured-grid">${featured.map(featuredClubCard).join('')}</div><p class="home-demo-content-note">Featured selection is illustrative demo content; club information is not yet verified.</p>
    </div>
  </section>

  <section class="home-events-section">
    <div class="w">
      <div class="home-section-head"><div><div class="home-section-kicker">WHAT’S HAPPENING</div><h2>Make room for <span>something new.</span></h2><p class="mut">Keep an eye on activities and opportunities around campus.</p></div><a class="b o s" href="#/events">View event calendar ↗</a></div>
      <div class="g home-event-grid">${nextEvents.map(evCard).join('')||'<div class="home-empty card pad"><span>✦</span><h3>Something exciting is on the way.</h3><p class="mut">New campus events will appear here when they are published.</p><a class="b o s" href="#/events">Browse events</a></div>'}</div>
    </div>
  </section>

  <section class="home-steps-section">
    <div class="w home-steps-wrap">
      <div><div class="home-section-kicker">GET INVOLVED</div><h2>Your next chapter<br><span>starts here.</span></h2><p class="mut">Joining a community is simple. Explore, apply and keep track — all in one place.</p><a class="b" href="#/clubs">Find your club ↗</a></div>
      <div class="home-steps">
        ${[['01','Explore','Find a club that matches your interests.'],['02','Apply','Share a few details through the application form.'],['03','Track','Check your application status with your reference ID.']].map(([n,t,d])=>`<div class="home-step"><span>${n}</span><div><h3>${t}</h3><p class="mut">${d}</p></div><b>↗</b></div>`).join('')}
      </div>
    </div>
  </section>

  <section class="home-final-section"><div class="w"><div class="home-final-card"><div class="home-section-kicker">YOUR CAMPUS JOURNEY</div><h2>Don’t just attend college.<br><span>Be part of it.</span></h2><p>Discover communities, meet collaborators and make your time on campus count.</p><a class="b home-primary" href="#/clubs">Get started <span aria-hidden="true">↗</span></a></div></div></section>`;
}

const Q={q:'',cat:'All'};

function clubs(){const cats=['All',...new Set(C.map(c=>c.cat))];return `<section class="clubs-discovery"><div class="w"><div class="clubs-discovery-head"><div><span class="home-section-kicker">FIND YOUR COMMUNITY</span><h2>Explore Clubs</h2><p class="mut">Search by club name, category or interest.</p></div><span id="club-count" class="discovery-count"></span></div><div class="clubs-search-wrap"><input id="cq" type="search" placeholder="Search clubs…" aria-label="Search clubs" value="${esc(Q.q)}" oninput="Q.q=this.value;cg()"><button type="button" class="clubs-clear" aria-label="Clear club search" onclick="Q.q='';render()">Clear</button></div><div class="chips clubs-category-chips">${cats.map(c=>`<button class="chip ${Q.cat==c?'on':''}" aria-pressed="${Q.cat==c}" onclick="Q.cat='${c}';render()">${c}</button>`).join('')}</div><div class="g" id="cgrid" aria-live="polite"></div></div></section>`}

function cg(){const r=C.filter(c=>(Q.cat=='All'||c.cat==Q.cat)&&(c.name+c.desc+c.cat).toLowerCase().includes(Q.q.toLowerCase()));const count=$('#club-count');if(count)count.textContent=`${r.length} ${r.length===1?'club':'clubs'} found`;$('#cgrid').innerHTML=r.map(clubCard).join('')||`<div class="clubs-empty card pad"><span>✦</span><h3>No clubs match your search</h3><p class="mut">Try a different keyword or clear the selected category.</p><button class="b o s" type="button" onclick="Q.q='';Q.cat='All';render()">Reset search & filters</button></div>`}

function club(id){
  const c=cl(id);
  if(!c)return nf();
  const o=S.cl[id]||{},t=team(c);
  const clubEvents=up().filter(e=>e.club==id);
  const activities={
    'Performing Arts':['Practice sessions and rehearsals','Auditions and stage performances','Inter-college showcases'],
    'Technology':['Hands-on workshops and build sessions','Hackathons and coding challenges','Collaborative projects'],
    'Creative':['Creative workshops and skill-sharing','Photo walks, exhibitions and showcases','Collaborative design projects'],
    'Sports':['Team practice and skill development','Friendly matches and tournaments','Fitness and sports activities'],
    'Academic':['Discussion circles and peer learning','Debates, quizzes and competitions','Knowledge-sharing sessions'],
    'Culture':['Festival planning and celebrations','Cultural showcases and performances','Campus community activities'],
    'Business':['Idea discussions and pitch practice','Entrepreneurship workshops','Team projects and mentoring'],
    'Environment':['Tree plantation drives and campus greening','Water-saving and electricity-saving awareness campaigns','Waste segregation, recycling and eco-friendly habit challenges']
  }[c.cat]||['Community meetups and collaborative activities','Skill-building sessions','Campus showcases and events'];
  return `
  <section class="club-profile-hero" style="--club-accent:${c.color}">
    <div class="w">
      <a class="club-back-link" href="#/clubs">← Back to communities</a>
      <div class="club-profile-banner">
        <div class="club-profile-copy">
          <span class="club-kicker">CAMPUS COMMUNITY · ${esc(c.cat.toUpperCase())}</span>
          <h1>${esc(c.name)}</h1>
          <p>${esc(o.desc||c.desc)}</p>
          <div class="club-profile-actions"><a class="b club-join-primary" href="#/join/${id}">Apply to join <span aria-hidden="true">↗</span></a><a class="b o" href="#/events">Explore events</a></div>
        </div>
        <div class="club-profile-symbol" aria-hidden="true"><span>${c.icon}</span><small>FIND YOUR<br>COMMUNITY</small></div>
        <div class="club-banner-orb"></div>
      </div>
    </div>
  </section>
  <section class="club-profile-content">
    <div class="w">
      <div class="club-content-grid">
        <main class="club-main-column">
          <div class="club-section-heading"><div><span class="home-section-kicker">ABOUT THE COMMUNITY</span><h2>What we’re <span>about.</span></h2></div></div>
          <div class="club-info-card card pad"><div class="club-info-icon">✦</div><div><h3>Our purpose</h3><p>${esc(o.mission||c.mission||'A welcoming space for students to explore their interests, learn together and take part in campus life. Add the club’s verified mission here when it is available.')}</p></div></div>
          <div class="club-section-heading club-subhead"><div><span class="home-section-kicker">GET INVOLVED</span><h2>Explore what you can <span>do.</span></h2></div></div>
          <div class="club-activity-grid">${activities.map((a,i)=>`<article class="club-activity-card"><span>0${i+1}</span><h3>${esc(a)}</h3><p>Activity examples — confirm the club’s actual schedule with its coordinator.</p></article>`).join('')}</div>
          <div class="club-section-heading club-subhead"><div><span class="home-section-kicker">MEET THE PEOPLE</span><h2>Community <span>team.</span></h2></div><span class="tag">Demo placeholders</span></div>
          <p class="mut club-note">These are sample names for layout preview, not verified club office-bearers. Replace them with approved team details before publishing.</p>
          <div class="club-team-grid">${t.map(p=>`<article class="club-team-card card"><div class="club-team-avatar">${esc(p.n.replace(/[\[\]]/g,'').split(' ').map(x=>x[0]).join('').slice(0,2))}</div><b>${esc(p.n)}</b><span>${esc(p.r)}</span></article>`).join('')}</div>
          <div class="club-section-heading club-subhead"><div><span class="home-section-kicker">CAMPUS CALENDAR</span><h2>Upcoming <span>events.</span></h2></div><a class="b o s" href="#/events">All events ↗</a></div>
          <div class="g club-events-grid">${clubEvents.map(evCard).join('')||'<div class="club-empty card pad"><span>✦</span><h3>No upcoming events listed.</h3><p class="mut">New events for this community will appear here when published.</p></div>'}</div>
        </main>
        <aside class="club-side-column">
          <div class="club-side-card card pad"><span class="home-section-kicker">READY TO TAKE PART?</span><h3>Find your place in the community.</h3><p class="mut">Interested in this club? Send an application and keep your reference ID to check its status.</p><a class="b club-join-primary" href="#/join/${id}">Apply to join ↗</a><div class="club-side-divider"></div><div class="club-side-detail"><span>Community</span><b>${esc(c.name)}</b></div><div class="club-side-detail"><span>Interest area</span><b>${esc(c.cat)}</b></div><div class="club-side-detail"><span>Eligibility</span><b>D. Y. Patil College students</b></div></div>
          <div class="club-side-note"><span>✦</span><b>Have a question?</b><p>Ask the college or club coordinator for verified meeting times, eligibility and contact details.</p></div>
        </aside>
      </div>
    </div>
  </section>`;
}

const newsItem=n=>`<div class="card pad" style="margin:10px 0"><div class="row sp"><span class="tag">${esc(n.type)}</span><span class="mut" style="font-size:12px">${fd(n.date)} · ${esc(n.by)}</span></div><h3 style="margin-top:8px">${esc(n.title)}</h3><p class="mut">${esc(n.body)}</p></div>`;

function join(id){const u=me();return `<section><div class="w" style="max-width:720px"><h2>Join a club</h2><p class="mut">Takes about two minutes. Fields marked * are required.</p><form id="jf" class="card pad" novalidate onsubmit="sendApp(event)"><div id="je"></div><div class="f2"><div><label>Full name *</label><input name="name" value="${u?esc(u.name):''}" autocomplete="name" maxlength="80" required></div><div><label>College email *</label><input name="email" type="email" value="${u?esc(u.email):''}" maxlength="120" required></div><div><label>Roll number / Student ID *</label><input name="roll" maxlength="30" required></div><div><label>Phone (optional)</label><input name="phone" type="tel" maxlength="20" inputmode="tel"></div><div><label>Department *</label><input name="dept" maxlength="80" required></div><div><label>Year / Semester *</label><select name="year"><option value="">Select…</option>${['1st year','2nd year','3rd year','4th year'].map(y=>`<option>${y}</option>`).join('')}</select></div></div><label>Club *</label><select name="club"><option value="">Select a club…</option>${C.map(c=>`<option value="${c.id}" ${c.id==id?'selected':''}>${esc(c.name)}</option>`).join('')}</select><label>Area of interest / preferred role *</label><input name="role" maxlength="80" required><label>Relevant skills / experience (optional)</label><textarea name="skills" rows="2" maxlength="500"></textarea><label>Why do you want to join? *</label><textarea name="why" rows="3" maxlength="1000" required></textarea><label>Availability *</label><input name="avail" placeholder="e.g. weekdays after 4 PM" maxlength="120" required><label style="display:flex;gap:8px;align-items:flex-start;font-weight:400"><input type="checkbox" name="consent" style="width:auto;margin-top:4px"> I consent to the club storing my details for membership processing.</label><button class="b" style="margin-top:14px">Submit application</button></form>

<h3 style="margin-top:30px">Check application status</h3><div class="card pad"><div class="f2"><div><label>Reference ID</label><input id="sr" placeholder="CN-XXXXXX"></div><div><label>College email</label><input id="se" type="email"></div></div><button class="b o s" style="margin-top:10px" onclick="lookup()">Check status</button><div id="so"></div></div></div></section>`}

function sendApp(ev){ev.preventDefault();const f=Object.fromEntries(new FormData(ev.target)),e=[];['name','email','roll','dept','year','club','role','why','avail'].forEach(k=>{if(!(f[k]||'').trim())e.push(k)});

let m='';if(e.length)m='Please complete all required fields.';else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((f.email||'').trim()))m='Enter a valid email address.';else if((f.name||'').trim().length<2)m='Name must be at least 2 characters.';else if((f.roll||'').trim().length<2)m='Enter a valid roll number / student ID.';else if((f.why||'').trim().length<10)m='Please add at least 10 characters in your motivation.';else if(f.phone&&!/^[+0-9 ()-]{7,20}$/.test(f.phone.trim()))m='Enter a valid phone number or leave it blank.';else if(!f.consent)m='Please tick the consent box.';else if(S.apps.some(a=>a.email.toLowerCase()==f.email.trim().toLowerCase()&&a.club==f.club))m='You have already applied to this club with this email.';

if(m){const box=$('#je');box.textContent='';const err=document.createElement('div');err.className='err';err.setAttribute('role','alert');err.textContent=m;box.appendChild(err);const first=ev.target.querySelector('[name]');if(first)first.focus();return}

['name','email','roll','phone','dept','role','skills','why','avail'].forEach(k=>f[k]=(f[k]||'').trim());const ref='CN-'+Math.random().toString(36).slice(2,8).toUpperCase();S.apps.push({ref,...f,status:'Pending',ts:day(0)});save();ev.target.outerHTML=`<div class="ok"><b>Application submitted!</b><p>Your reference ID is <b>${ref}</b>. Status: Pending. Keep this ID to check your status below.</p><a class="b s" href="#/clubs">Back to clubs</a></div>`}

function lookup(){const ref=$('#sr').value.trim().toUpperCase(),email=$('#se').value.trim().toLowerCase(),out=$('#so');out.textContent='';if(!ref||!email){const err=document.createElement('div');err.className='err';err.textContent='Enter both reference ID and college email.';out.appendChild(err);return}const a=S.apps.find(a=>a.ref==ref&&a.email.toLowerCase()==email);if(a){const p=document.createElement('p');p.textContent=cl(a.club).name+' — '+a.status;out.appendChild(p)}else{const err=document.createElement('div');err.className='err';err.textContent='No application found for that reference and email.';out.appendChild(err)}}

const E={q:'',cat:'All',v:'list',period:'upcoming',m:0};

function events(){
  const cats=['All',...new Set(S.events.map(e=>e.cat))];
  const totalUpcoming=S.events.filter(e=>e.date>=day(0)).length;
  return `<section class="events-page"><div class="w">
    <div class="events-hero"><div><div class="home-section-kicker">CAMPUS CALENDAR</div><h1>Find your next <span>moment.</span></h1><p>Discover workshops, performances, competitions and the moments that bring campus together.</p></div><div class="events-hero-mark"><span>✦</span><small>WHAT’S<br>HAPPENING</small></div></div>
    <div class="events-summary"><div><b>${totalUpcoming}</b><span>Upcoming events</span></div><div><b>${S.events.length}</b><span>Published in this demo</span></div><div><b>${new Set(S.events.map(e=>e.club)).size}</b><span>Communities involved</span></div></div>
    <div class="events-toolbar"><div class="events-search"><span>⌕</span><input id="eq" type="search" placeholder="Search events, venues or clubs…" aria-label="Search events" value="${esc(E.q)}" oninput="E.q=this.value;eg()"><button type="button" aria-label="Clear search" onclick="E.q='';eg();const q=document.querySelector('#eq');if(q)q.value=''">×</button></div><div class="events-view-toggle"><button class="chip ${E.v=='list'?'on':''}" aria-pressed="${E.v=='list'}" onclick="E.v='list';render()">☷ List</button><button class="chip ${E.v=='cal'?'on':''}" aria-pressed="${E.v=='cal'}" onclick="E.v='cal';render()">▦ Calendar</button></div></div>
    <div class="events-filter-row"><div class="events-period"><button class="chip ${E.period=='upcoming'?'on':''}" aria-pressed="${E.period=='upcoming'}" onclick="E.period='upcoming';render()">Upcoming</button><button class="chip ${E.period=='past'?'on':''}" aria-pressed="${E.period=='past'}" onclick="E.period='past';render()">Past events</button><button class="chip ${E.period=='all'?'on':''}" aria-pressed="${E.period=='all'}" onclick="E.period='all';render()">All</button></div><div class="chips events-categories">${cats.map(c=>`<button class="chip ${E.cat==c?'on':''}" aria-pressed="${E.cat==c}" onclick="E.cat='${c}';render()">${c}</button>`).join('')}</div></div>
    <div class="events-results-head"><div><div class="home-section-kicker">${E.period=='past'?'LOOK BACK':'MAKE PLANS'}</div><h2>${E.period=='past'?'Past events':E.period=='all'?'All events':'Coming up next'}</h2></div><span id="event-count"></span></div><div id="eg"></div>
    <p class="events-demo-note">Event information shown here is demonstration content until verified college events are published.</p>
  </div></section>`
}

function eventPageCard(e){
  const c=cl(e.club)||C[0],d=new Date(e.date+'T00:00:00');
  const month=d.toLocaleDateString('en-IN',{month:'short'}).toUpperCase(),date=d.toLocaleDateString('en-IN',{day:'2-digit'});
  const past=e.date<day(0);
  return `<article class="event-page-card"><div class="event-card-accent" style="--event-accent:${c.color}"></div><div class="event-date-block"><b>${date}</b><span>${month}</span></div><div class="event-page-main"><div class="event-meta"><span class="tag">${esc(e.cat)}</span><span class="event-club-label">${c.icon} ${esc(c.name)}</span></div><h3>${esc(e.title)}</h3><p>${esc(e.desc)}</p><div class="event-details-line"><span>◷ ${esc(e.time)}</span><span>⌖ ${esc(e.venue)}</span></div></div><div class="event-card-action">${past?'<span class="event-past-label">Completed</span>':`<button class="b s c" onclick="regDlg('${e.id}')">Register ↗</button>`}</div></article>`
}

function eg(){
  const today=day(0);
  let r=S.events.filter(e=>E.period=='all'||(E.period=='past'?e.date<today:e.date>=today));
  r=r.filter(e=>(E.cat=='All'||e.cat==E.cat)&&(e.title+' '+e.desc+' '+e.venue+' '+(cl(e.club)?.name||'')).toLowerCase().includes(E.q.toLowerCase())).sort((a,b)=>E.period=='past'?b.date.localeCompare(a.date):a.date.localeCompare(b.date));
  const count=$('#event-count');if(count)count.textContent=`${r.length} ${r.length==1?'event':'events'} found`;
  if(E.v=='list'){$('#eg').innerHTML=r.length?`<div class="events-list">${r.map(eventPageCard).join('')}</div>`:`<div class="events-empty card"><span>✦</span><h3>No events found</h3><p class="mut">Try another search or switch the event period or category.</p><button class="b o s" onclick="E.q='';E.cat='All';E.period='upcoming';render()">Clear filters</button></div>`;return}
  const d=new Date();d.setMonth(d.getMonth()+E.m,1);const y=d.getFullYear(),mo=d.getMonth(),n=new Date(y,mo+1,0).getDate();
  let h=`<div class="calendar-panel"><div class="calendar-heading"><button class="chip" aria-label="Previous month" onclick="E.m--;eg()">←</button><b>${d.toLocaleDateString('en-IN',{month:'long',year:'numeric'})}</b><button class="chip" aria-label="Next month" onclick="E.m++;eg()">→</button></div><div class="cal events-calendar">${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(x=>`<div class="h">${x}</div>`).join('')}${'<div class="calendar-blank"></div>'.repeat(d.getDay())}`;
  for(let i=1;i<=n;i++){const k=`${y}-${String(mo+1).padStart(2,'0')}-${String(i).padStart(2,'0')}`;const dayEvents=r.filter(e=>e.date==k);h+=`<div class="calendar-day ${k==today?'is-today':''}"><span class="calendar-day-number">${i}</span>${dayEvents.map(e=>`<button class="calendar-event" style="--event-accent:${(cl(e.club)||C[0]).color}" onclick="regDlg('${e.id}')" title="${esc(e.title)}">${esc(e.title)}</button>`).join('')}</div>`}
  $('#eg').innerHTML=h+'</div></div>';
}

function regDlg(id){const e=S.events.find(x=>x.id==id),u=me();if(!e){toast('This event is no longer available.');return}$('#dlg').innerHTML=`<form onsubmit="doReg(event,'${id}')"><h3>${esc(e.title)}</h3><p class="mut">${fd(e.date)} · ${esc(e.time)} · ${esc(e.venue)}</p><div id="re"></div><label>Name</label><input name="name" value="${u?esc(u.name):''}" maxlength="80" required><label>College email</label><input name="email" type="email" value="${u?esc(u.email):''}" maxlength="120" required><div class="row" style="margin-top:14px"><button class="b">Confirm registration</button><button type="button" class="b o" onclick="$('#dlg').close()">Cancel</button></div></form>`;$('#dlg').showModal()}

function doReg(ev,id){ev.preventDefault();const raw=Object.fromEntries(new FormData(ev.target)),f={name:(raw.name||'').trim(),email:(raw.email||'').trim().toLowerCase()},exists=S.events.some(x=>x.id==id),m=!exists?'This event is no longer available.':f.name.length<2?'Enter a valid name.':!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)?'Enter a valid email.':S.regs.some(r=>r.ev==id&&(r.email||'').trim().toLowerCase()==f.email)?'You are already registered for this event.':'';if(m){const box=$('#re');box.textContent='';const err=document.createElement('div');err.className='err';err.setAttribute('role','alert');err.textContent=m;box.appendChild(err);return}S.regs.push({ev:id,name:f.name,email:f.email,ts:day(0)});save();$('#dlg').innerHTML=`<div class="ok"><b>You’re registered!</b><p>Confirmation for ${esc(f.email)} (demo — no email is sent).</p></div><button class="b" onclick="$('#dlg').close()">Close</button>`}

const N={f:'all'};

function news(){return `<section><div class="w"><h2>Announcements & resources</h2><div class="chips">${['all','college',...C.map(c=>c.id)].map(k=>`<button class="chip ${N.f==k?'on':''}" onclick="N.f='${k}';render()">${k=='all'?'All':k=='college'?'College-wide':cl(k).name}</button>`).join('')}</div>${[...S.news].filter(n=>N.f=='all'||(N.f=='college'?n.club=='all':n.club==N.f)).sort((a,b)=>b.date.localeCompare(a.date)).map(newsItem).join('')||'<p class="mut">No announcements here yet.</p>'}<h3 style="margin-top:28px">Resources <span class="tag">Sample — no files attached</span></h3>${['Club constitution & guidelines','Event permission form','Brand kit & logos'].map(x=>`<div class="card pad" style="margin:8px 0">📄 ${x}</div>`).join('')}</div></section>`}

const about=()=>`<section><div class="w" style="max-width:720px"><h2>About ClubNex</h2><p>ClubNex gathers every D. Y. Patil College of Engineering and Innovation, Talegaon club, event and membership process in one place. Replace the sample content with your college’s real information in the admin dashboard.</p><p class="mut">This is a demo build: data lives in your browser only and logins are simulated. A production version needs a real backend (e.g. Supabase Auth + Postgres with row-level security).</p></div></section>`;

let LM='in';

function login(){
  const s=LM=='up';
  return `<section class="auth-page"><div class="w auth-wrap">
    <div class="auth-intro">
      <span class="home-eyebrow"><span class="pulse-dot"></span> CLUBNEX ACCOUNT</span>
      <p class="home-section-kicker">YOUR CAMPUS, YOUR COMMUNITY</p>
      <h1>${s?'Create your':'Welcome'} <span>account.</span></h1>
      <p class="auth-lead">${s?'Join the ClubNex community and keep your club applications and event registrations in one place.':'Sign in to continue your campus journey, track applications and discover what’s happening.'}</p>
      <div class="auth-benefits">
        <div><span>✦</span><p><b>One campus hub</b><small>Clubs, events and announcements together.</small></p></div>
        <div><span>✓</span><p><b>Stay up to date</b><small>Keep track of your applications and registrations.</small></p></div>
      </div>
    </div>
    <div class="auth-panel card">
      <div class="auth-tabs"><button class="auth-tab ${!s?'active':''}" type="button" onclick="LM='in';render()">Log in</button><button class="auth-tab ${s?'active':''}" type="button" onclick="LM='up';render()">Create account</button></div>
      <div class="auth-form-head"><span class="home-section-kicker">${s?'NEW HERE?':'WELCOME BACK'}</span><h2>${s?'Get started':'Sign in'}</h2><p class="mut">${s?'Create a student account to get started.':'Use your ClubNex demo account to continue.'}</p></div>
      <form class="auth-form" onsubmit="doLogin(event)">
        <div id="le"></div>
        ${s?'<label for="auth-name">Full name</label><input id="auth-name" name="name" placeholder="Enter your full name" autocomplete="name" required>':''}
        <label for="auth-email">College email</label><input id="auth-email" name="email" type="email" placeholder="you@example.com" autocomplete="email" required>
        <label for="auth-password">Password</label><div class="password-wrap"><input id="auth-password" name="pw" type="password" placeholder="At least 8 characters" autocomplete="${s?'new-password':'current-password'}" minlength="8" required><button type="button" class="password-toggle" onclick="togglePassword()" aria-label="Show password">Show</button></div>
        <button class="b auth-submit" type="submit">${s?'Create student account':'Log in to ClubNex'} <span>↗</span></button>
      </form>
      <p class="auth-switch">${s?'Already have an account?':'New to ClubNex?'} <button type="button" onclick="LM='${s?'in':'up'}';render()">${s?'Log in':'Create an account'}</button></p>
      <details class="demo-access"><summary>View demo login accounts</summary><div><p><b>Student</b><br><code>student@demo.edu</code> / <code>demo1234</code></p><p><b>College admin</b><br><code>admin@demo.edu</code> / <code>admin1234</code></p><p><b>Dance club admin</b><br><code>dance@demo.edu</code> / <code>dance1234</code></p></div></details>
      <p class="auth-demo-note">Demo mode: accounts and data are stored in this browser only. Do not use a personal password.</p>
    </div>
  </div></section>`;
}

function togglePassword(){
  const input=$('#auth-password'),button=$('.password-toggle');
  if(!input||!button)return;
  const show=input.type==='password';input.type=show?'text':'password';
  button.textContent=show?'Hide':'Show';button.setAttribute('aria-label',show?'Hide password':'Show password');
}

function doLogin(ev){ev.preventDefault();const f=Object.fromEntries(new FormData(ev.target)),em=(f.email||'').trim().toLowerCase();let m='';if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em))m='Enter a valid email.';else if((f.pw||'').length<8)m='Password must be at least 8 characters.';else if(LM=='up'){if(!(f.name||'').trim())m='Enter your name.';else if(S.users.some(u=>u.email==em))m='An account with this email exists.';else S.users.push({email:em,pw:hash(f.pw),name:f.name.trim(),role:'student'})}if(!m){const u=S.users.find(u=>u.email==em&&u.pw==hash(f.pw));if(!u)m='Incorrect email or password.';else{S.me=em;save();location.hash=isAd(u)?'#/admin':'#/profile';return}}$('#le').innerHTML=`<div class="err" role="alert">${m}</div>`}

const out=()=>{S.me=null;save();location.hash='#/'};

function profile(){
  const u=me();
  if(!u){location.hash='#/login';return ''}
  const a=S.apps.filter(x=>x.email.toLowerCase()==u.email).sort((x,y)=>String(y.ts).localeCompare(String(x.ts)));
  const regs=S.regs.filter(r=>r.email.toLowerCase()==u.email).map(r=>({...r,event:S.events.find(e=>e.id==r.ev)})).filter(r=>r.event).sort((x,y)=>x.event.date.localeCompare(y.event.date));
  const pending=a.filter(x=>x.status=='Pending').length;
  const approved=a.filter(x=>x.status=='Approved').length;
  const initials=(u.name||'Student').trim().split(/\s+/).map(x=>x[0]).join('').slice(0,2).toUpperCase();
  return `<section class="student-dashboard"><div class="w">
    <div class="dashboard-welcome">
      <div><span class="home-section-kicker">STUDENT SPACE</span><h1>Your campus, <span>at a glance.</span></h1><p class="mut">Welcome back, ${esc(u.name)}. Here’s what’s happening with your campus journey.</p></div>
      <button class="b o dashboard-logout" onclick="out()">↗ Log out</button>
    </div>
    <div class="dashboard-profile-card card">
      <div class="dashboard-avatar">${esc(initials)}</div><div class="dashboard-identity"><span class="home-section-kicker">SIGNED IN AS</span><h2>${esc(u.name)}</h2><p>${esc(u.email)}</p><span class="dashboard-role">Student account</span></div>
      <a class="b o s" href="#/clubs">Explore communities ↗</a>
    </div>
    <div class="dashboard-stats">
      <article class="dashboard-stat card"><span class="dashboard-stat-icon">▤</span><b>${a.length}</b><span>Club applications</span></article>
      <article class="dashboard-stat card"><span class="dashboard-stat-icon">◷</span><b>${pending}</b><span>Awaiting review</span></article>
      <article class="dashboard-stat card"><span class="dashboard-stat-icon">✓</span><b>${approved}</b><span>Approved</span></article>
      <article class="dashboard-stat card"><span class="dashboard-stat-icon">▦</span><b>${regs.length}</b><span>Event registrations</span></article>
    </div>
    <div class="dashboard-content-grid">
      <main class="dashboard-main">
        <div class="dashboard-section-head"><div><span class="home-section-kicker">YOUR APPLICATIONS</span><h2>Club applications</h2><p class="mut">Follow the progress of the communities you’ve applied to.</p></div><a class="b o s" href="#/clubs">Find a club ↗</a></div>
        <div class="dashboard-application-list">${a.map(x=>{const c=cl(x.club)||C[0];const status=x.status||'Pending';const step=status==='Approved'?3:status==='Rejected'?3:2;const statusNote=status==='Approved'?'Application approved':status==='Rejected'?'Application not selected':'Waiting for club review';return `<article class="dashboard-application card"><div class="dashboard-app-top"><div class="dashboard-app-icon" style="--club-accent:${c.color}">${c.icon}</div><div class="dashboard-app-info"><h3>${esc(c.name)}</h3><p>${esc(x.ref)} <span>·</span> Submitted ${fd(x.ts)}</p></div><span class="st ${esc(status)}">${esc(status)}</span></div><div class="dashboard-app-progress" aria-label="Application progress"><div class="dashboard-progress-step ${step>=1?'done':''}"><i>✓</i><span>Submitted</span></div><div class="dashboard-progress-line ${step>=2?'done':''}"></div><div class="dashboard-progress-step ${step>=2?'done':''} ${status==='Pending'?'current':''}"><i>${status==='Pending'?'2':'✓'}</i><span>Review</span></div><div class="dashboard-progress-line ${step>=3?'done':''}"></div><div class="dashboard-progress-step ${step>=3?'done':''} ${status==='Pending'?'future':''}"><i>${step>=3?'✓':'3'}</i><span>Decision</span></div></div><p class="dashboard-app-status-note">${statusNote}</p></article>`}).join('')||`<div class="dashboard-empty card"><span>✦</span><h3>Your next chapter starts here.</h3><p class="mut">You haven’t applied to any clubs yet. Explore communities and find one that matches your interests.</p><a class="b" href="#/clubs">Explore clubs ↗</a></div>`}</div>
        <div class="dashboard-section-head dashboard-events-head"><div><span class="home-section-kicker">YOUR CAMPUS CALENDAR</span><h2>Event registrations</h2><p class="mut">Events you’ve signed up for.</p></div><a class="b o s" href="#/events">Discover events ↗</a></div>
        <div class="dashboard-registration-list">${regs.map(r=>`<article class="dashboard-registration card"><div class="dashboard-date"><b>${new Date(r.event.date+'T00:00:00').toLocaleDateString('en-IN',{day:'2-digit'})}</b><span>${new Date(r.event.date+'T00:00:00').toLocaleDateString('en-IN',{month:'short'}).toUpperCase()}</span></div><div><h3>${esc(r.event.title)}</h3><p class="mut">${fd(r.event.date)} · ${esc(r.event.time)} · ${esc(r.event.venue)}</p></div><span class="dashboard-reg-label">${r.event.date>=day(0)?'Registered':'Past event'}</span></article>`).join('')||`<div class="dashboard-empty card compact"><span>▦</span><h3>No event registrations yet</h3><p class="mut">Discover upcoming campus activities and reserve your place.</p><a class="b o s" href="#/events">Browse events ↗</a></div>`}</div>
      </main>
      <aside class="dashboard-sidebar">
        <div class="dashboard-side-card card"><span class="home-section-kicker">QUICK ACTIONS</span><h3>Make the most of campus life.</h3><a href="#/clubs"><span>✦</span><div><b>Explore clubs</b><small>Find your community</small></div><i>↗</i></a><a href="#/events"><span>▦</span><div><b>Browse events</b><small>See what’s happening</small></div><i>↗</i></a><a href="#/news"><span>◉</span><div><b>Announcements</b><small>Catch the latest updates</small></div><i>↗</i></a></div>
        <div class="dashboard-side-note"><span>✦</span><b>Keep your reference ID</b><p>Use the reference ID shown with each application if you need to check its status later.</p></div>
        ${isAd(u)?'<a class="b dashboard-admin-link" href="#/admin">Open admin dashboard ↗</a>':''}
      </aside>
    </div>
    <p class="dashboard-demo-note">ClubNex is currently running in demo mode. Your information is saved in this browser and is not yet connected to the college’s official systems.</p>
  </div></section>`;
}

const AT={t:'ov',st:'All',q:''};

function admin(){
  const u=me();
  if(!isAd(u))return `<section><div class="w"><div class="err" role="alert"><b>Access denied.</b> Administrator sign-in required. This demo role check runs in the browser only.</div><a class="b" href="#/login">Go to login</a></div></section>`;

  const college=u.role==='college';
  const sc=college?C:C.filter(c=>c.id===u.club);
  const ids=sc.map(c=>c.id);
  const ap=S.apps.filter(a=>ids.includes(a.club));
  const ev=S.events.filter(e=>ids.includes(e.club));
  const nw=S.news.filter(n=>ids.includes(n.club)||(college&&n.club==='all'));
  const pending=ap.filter(a=>a.status==='Pending').length;
  const approved=ap.filter(a=>a.status==='Approved').length;
  const upcoming=ev.filter(e=>e.date>=day(0));
  const registrations=S.regs.filter(r=>ev.some(e=>e.id===r.ev));
  const tabs=[['ov','Overview','▦'],['ap','Applications','▤'],['ev','Events','◷'],['nw','Announcements','◉'],['cl','Clubs','✦']];
  const tabNames={ov:'Overview',ap:'Applications',ev:'Events',nw:'Announcements',cl:'Club settings'};
  let body='';

  if(AT.t==='ov'){
    const recent=[...ap].sort((a,b)=>String(b.ts).localeCompare(String(a.ts))).slice(0,5);
    body=`
      <div class="admin-kpi-grid">
        <article class="admin-kpi"><span class="admin-kpi-icon">✦</span><div><small>${college?'Managed clubs':'Your club'}</small><b>${sc.length}</b><span>Community spaces</span></div></article>
        <article class="admin-kpi"><span class="admin-kpi-icon">▤</span><div><small>Total applications</small><b>${ap.length}</b><span>Membership requests</span></div></article>
        <article class="admin-kpi"><span class="admin-kpi-icon">◷</span><div><small>Awaiting review</small><b>${pending}</b><span>Need your attention</span></div></article>
        <article class="admin-kpi"><span class="admin-kpi-icon">✓</span><div><small>Approved</small><b>${approved}</b><span>Accepted applications</span></div></article>
        <article class="admin-kpi"><span class="admin-kpi-icon">▦</span><div><small>Upcoming events</small><b>${upcoming.length}</b><span>Scheduled activities</span></div></article>
        <article class="admin-kpi"><span class="admin-kpi-icon">◎</span><div><small>Registrations</small><b>${registrations.length}</b><span>Event sign-ups</span></div></article>
      </div>
      <div class="admin-overview-grid">
        <section class="admin-panel">
          <div class="admin-panel-heading"><div><span class="home-section-kicker">LATEST ACTIVITY</span><h3>Recent applications</h3></div><button class="b o s" onclick="AT.t='ap';render()">View all ↗</button></div>
          ${recent.length?`<div class="admin-recent-list">${recent.map(a=>`<div class="admin-recent-row"><span class="admin-mini-avatar">${esc((a.name||'?').trim().split(/\s+/).map(x=>x[0]).join('').slice(0,2).toUpperCase())}</span><div><b>${esc(a.name)}</b><small>${esc((cl(a.club)||{}).name||'Club')} · ${esc(a.ref)}</small></div><span class="st ${esc(a.status)}">${esc(a.status)}</span></div>`).join('')}</div>`:'<div class="admin-empty">No applications have been submitted yet.</div>'}
        </section>
        <section class="admin-panel">
          <div class="admin-panel-heading"><div><span class="home-section-kicker">QUICK ACTIONS</span><h3>Manage your campus</h3></div></div>
          <button class="admin-quick-action" onclick="AT.t='ap';render()"><span>▤</span><div><b>Review applications</b><small>${pending} waiting for review</small></div><i>↗</i></button>
          <button class="admin-quick-action" onclick="AT.t='ev';render()"><span>＋</span><div><b>Create an event</b><small>Publish a campus activity</small></div><i>↗</i></button>
          <button class="admin-quick-action" onclick="AT.t='nw';render()"><span>◉</span><div><b>Post an announcement</b><small>Share an important update</small></div><i>↗</i></button>
        </section>
      </div>
      <div class="admin-demo-warning"><b>Demo dashboard</b><span>Changes are saved only in this browser. Connect a secure backend before using real student records.</span></div>`;
  }

  if(AT.t==='ap'){
    const r=ap.filter(a=>(AT.st==='All'||a.status===AT.st)&&(a.name+' '+a.email+' '+a.ref+' '+a.roll).toLowerCase().includes((AT.q||'').toLowerCase()));
    body=`
      <div class="admin-panel">
        <div class="admin-panel-heading"><div><span class="home-section-kicker">MEMBERSHIP REVIEW</span><h3>Club applications</h3><p class="mut">Review student details and update each application status.</p></div><span class="admin-count">${r.length} results</span></div>
        <div class="admin-toolbar"><input class="admin-search" aria-label="Search applications" placeholder="Search name, email, roll no. or reference…" value="${esc(AT.q)}" oninput="AT.q=this.value;render()"><div class="admin-status-filters">${['All','Pending','Approved','Rejected'].map(s=>`<button class="chip ${AT.st===s?'on':''}" onclick="AT.st='${s}';render()">${s}</button>`).join('')}</div></div>
        <div class="tw admin-table-wrap"><table class="admin-table"><thead><tr><th>Student</th><th>Club</th><th>Reference</th><th>Submitted</th><th>Status</th><th>Actions</th></tr></thead><tbody>
        ${r.map(a=>`<tr><td><b>${esc(a.name)}</b><small>${esc(a.email)}<br>${esc(a.roll||'')} · ${esc(a.dept||'')} · ${esc(a.year||'')}</small></td><td>${esc((cl(a.club)||{}).name||'Unknown club')}</td><td><code>${esc(a.ref)}</code></td><td>${fd(a.ts)}</td><td><span class="st ${esc(a.status)}">${esc(a.status)}</span></td><td><div class="admin-action-group"><button class="b s admin-approve" ${a.status==='Approved'?'disabled':''} onclick="setSt('${a.ref}','Approved')">Approve</button><button class="b s o admin-reject" ${a.status==='Rejected'?'disabled':''} onclick="setSt('${a.ref}','Rejected')">Reject</button></div></td></tr>`).join('')||'<tr><td colspan="6"><div class="admin-empty">No applications match these filters.</div></td></tr>'}
        </tbody></table></div>
      </div>`;
  }

  if(AT.t==='ev'){
    body=`
      <div class="admin-panel admin-form-panel"><div class="admin-panel-heading"><div><span class="home-section-kicker">CAMPUS CALENDAR</span><h3>Create a new event</h3><p class="mut">Add an activity that students can discover and register for.</p></div></div>
      <form class="admin-create-form" onsubmit="addEv(event)"><div class="f2"><div><label>Event title *</label><input name="title" placeholder="e.g. Coding workshop" required maxlength="100"></div><div><label>Club *</label><select name="club">${sc.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></div><div><label>Date *</label><input name="date" type="date" min="${day(0)}" required></div><div><label>Time *</label><input name="time" placeholder="e.g. 4:00 PM" required></div><div><label>Venue *</label><input name="venue" placeholder="Location on campus" required maxlength="100"></div><div><label>Category</label><select name="cat">${['Workshop','Competition','Auditions','Festival','Meeting'].map(x=>`<option>${x}</option>`).join('')}</select></div></div><label>Description</label><textarea name="desc" rows="3" placeholder="Tell students what to expect…" maxlength="500"></textarea><button class="b" type="submit">＋ Publish event</button></form></div>
      <div class="admin-panel admin-list-panel"><div class="admin-panel-heading"><div><span class="home-section-kicker">PUBLISHED ACTIVITIES</span><h3>Manage events</h3></div><span class="admin-count">${ev.length} events</span></div>
      <div class="tw"><table class="admin-table"><thead><tr><th>Event</th><th>Date & time</th><th>Registrations</th><th>Action</th></tr></thead><tbody>${ev.map(e=>`<tr><td><b>${esc(e.title)}</b><small>${esc(e.venue)} · ${esc(e.cat)}</small></td><td>${fd(e.date)}<small>${esc(e.time)}</small></td><td>${S.regs.filter(r=>r.ev===e.id).length}</td><td><button class="b s o admin-reject" onclick="del('events','${e.id}')">Delete</button></td></tr>`).join('')||'<tr><td colspan="4"><div class="admin-empty">No events published yet. Create your first event above.</div></td></tr>'}</tbody></table></div></div>`;
  }

  if(AT.t==='nw'){
    body=`
      <div class="admin-panel admin-form-panel"><div class="admin-panel-heading"><div><span class="home-section-kicker">CAMPUS COMMUNICATION</span><h3>Publish an announcement</h3><p class="mut">Share notices, deadlines and important updates with students.</p></div></div>
      <form class="admin-create-form" onsubmit="addNews(event)"><div class="f2"><div><label>Announcement title *</label><input name="title" placeholder="Write a clear title" required maxlength="120"></div><div><label>Audience *</label><select name="club">${college?'<option value="all">Entire college</option>':''}${sc.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></div></div><label>Announcement type</label><select name="type">${['Notice','Meeting','Audition','Deadline','Update'].map(x=>`<option>${x}</option>`).join('')}</select><label>Details *</label><textarea name="body" rows="4" placeholder="Add the information students need…" required maxlength="1200"></textarea><button class="b" type="submit">Publish announcement ↗</button></form></div>
      <div class="admin-panel admin-list-panel"><div class="admin-panel-heading"><div><span class="home-section-kicker">RECENT UPDATES</span><h3>Manage announcements</h3></div><span class="admin-count">${nw.length} posts</span></div>
      <div class="admin-announcement-list">${[...nw].sort((a,b)=>b.date.localeCompare(a.date)).map(n=>`<article class="admin-announcement"><div><span class="tag">${esc(n.type)}</span><h4>${esc(n.title)}</h4><p>${esc(n.body)}</p><small>${fd(n.date)} · ${esc(n.by||'Admin')}</small></div><button class="b s o admin-reject" onclick="del('news','${n.id}')">Delete</button></article>`).join('')||'<div class="admin-empty">No announcements yet.</div>'}</div></div>`;
  }

  if(AT.t==='cl'){
    body=`<div class="admin-panel"><div class="admin-panel-heading"><div><span class="home-section-kicker">COMMUNITY PROFILE</span><h3>Club information</h3><p class="mut">Keep descriptions and mission statements clear and up to date.</p></div></div>
      <div class="admin-club-settings">${sc.map(c=>{const o=S.cl[c.id]||{};return `<form class="admin-club-form" onsubmit="editCl(event,'${c.id}')"><div class="admin-club-form-title"><span style="background:${c.color}">${c.icon}</span><div><b>${esc(c.name)}</b><small>${esc(c.cat)}</small></div></div><label>Description</label><textarea name="desc" rows="3" maxlength="400">${esc(o.desc||c.desc)}</textarea><label>Mission statement</label><textarea name="mission" rows="3" maxlength="600" placeholder="Describe the club’s purpose…">${esc(o.mission||'')}</textarea><button class="b s" type="submit">Save changes</button></form>`}).join('')}</div>
      <p class="admin-help-note">Team member editing and image uploads are not available in this browser-only demo.</p></div>`;
  }

  return `<section class="admin-page"><div class="w">
    <div class="admin-heading"><div><span class="home-section-kicker">CLUBNEX CONTROL CENTER</span><h1>Admin <span>workspace.</span></h1><p>Manage applications, activities and community updates from one place.</p></div><div class="admin-heading-actions"><span class="admin-live-label"><i></i> Demo workspace</span><button class="b o s" onclick="out()">Log out ↗</button></div></div>
    <div class="admin-user-strip"><div class="admin-user-avatar">${esc((u.name||'A').trim().split(/\s+/).map(x=>x[0]).join('').slice(0,2).toUpperCase())}</div><div><small>SIGNED IN AS</small><b>${esc(u.name)}</b><span>${college?'College administrator':'Club administrator · '+esc(sc[0]?.name||'Club')}</span></div><span class="admin-role-pill">${college?'COLLEGE ADMIN':'CLUB ADMIN'}</span></div>
    <div class="admin-workspace"><aside class="admin-nav"><span class="admin-nav-label">WORKSPACE</span>${tabs.map(([k,l,ic])=>`<button class="${AT.t===k?'active':''}" onclick="AT.t='${k}';render()"><span>${ic}</span>${l}${k==='ap'&&pending?`<i>${pending}</i>`:''}</button>`).join('')}<div class="admin-nav-foot"><b>ClubNex</b><small>Local demo · v1</small></div></aside><main class="admin-main"><div class="admin-main-title"><div><span class="home-section-kicker">${college?'COLLEGE MANAGEMENT':'COMMUNITY MANAGEMENT'}</span><h2>${tabNames[AT.t]||'Overview'}</h2></div><span class="admin-scope">${college?'All college clubs':esc(sc[0]?.name||'Your club')}</span></div>${body}</main></div>
    <p class="admin-security-note">Demo mode only: browser-based roles and localStorage are not secure for real student data. Use a server-authenticated backend before launch.</p>
  </div></section>`;
}
const setSt=(r,s)=>{S.apps.find(a=>a.ref==r).status=s;save();render();toast('Application '+s.toLowerCase())};

const del=(k,id)=>{S[k]=S[k].filter(x=>x.id!=id);save();render()};

function addEv(ev){ev.preventDefault();const f=Object.fromEntries(new FormData(ev.target));if(!f.title.trim()||!f.date||!f.time.trim()||!f.venue.trim()){toast('Please complete the required event fields.');return}if(f.date<day(0)){toast('Event date cannot be in the past.');return}f.title=f.title.trim();f.time=f.time.trim();f.venue=f.venue.trim();f.desc=(f.desc||'').trim();S.events.push({id:'e'+Date.now(),...f});save();render();toast('Event added')}

function addNews(ev){ev.preventDefault();const f=Object.fromEntries(new FormData(ev.target)),u=me();if(!f.title.trim()||!f.body.trim()){toast('Please complete the announcement title and details.');return}f.title=f.title.trim();f.body=f.body.trim();S.news.push({id:'n'+Date.now(),...f,date:day(0),by:u.name});save();render();toast('Published')}

function editCl(ev,id){ev.preventDefault();const f=Object.fromEntries(new FormData(ev.target));S.cl[id]=f;save();toast('Club saved')}

const nf=()=>`<section><div class="w"><h2>Page not found</h2><a class="b" href="#/">Back home</a></div></section>`;

function render(){const [p,a]=(location.hash.slice(2)||'').split('/');const v={'':home,clubs,club,join,events,news,about,login,profile,admin}[p]||nf;const y=scrollY;$('#app').innerHTML=v(a);if(p=='clubs')cg();if(p=='events')eg();

const u=me();$('#nl').innerHTML=NAV.map(([k,l])=>`<a href="#/${k}" class="${k==p?'on':''}">${l}</a>`).join('')+(u?`<a href="#/profile" class="b s">${isAd(u)?'Dashboard':'Profile'}</a>`:'<a href="#/login" class="b s">Login</a>');$('#nl').classList.remove('open');$('#mb').setAttribute('aria-expanded','false');$('#mb').setAttribute('aria-label','Open navigation menu');$('#mb').textContent='☰';if(p==render.p)scrollTo(0,y);else scrollTo(0,0);render.p=p;document.title=(p&&p!='clubs'?p[0].toUpperCase()+p.slice(1)+' · ':'')+'ClubNex — College Club Hub'}

function toggleMenu(){const links=$('#nl'),btn=$('#mb'),open=links.classList.toggle('open');btn.setAttribute('aria-expanded',String(open));btn.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');btn.textContent=open?'×':'☰'}
$('#mb').addEventListener('click',toggleMenu);$('#nl').addEventListener('click',e=>{if(e.target.closest('a')){const links=$('#nl'),btn=$('#mb');links.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','Open navigation menu');btn.textContent='☰'}});document.addEventListener('click',e=>{const links=$('#nl'),btn=$('#mb');if(links.classList.contains('open')&&!links.contains(e.target)&&!btn.contains(e.target)){links.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','Open navigation menu');btn.textContent='☰'}});document.addEventListener('keydown',e=>{if(e.key==='Escape'){const links=$('#nl'),btn=$('#mb');links.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','Open navigation menu');btn.textContent='☰'}});
addEventListener('hashchange',render);render();
