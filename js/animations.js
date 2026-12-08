/**
 * VIDYUTX — MOTION & SCROLL ENGINE (VANILLA JS)
 * Handles scroll progress, reveal animations, count-up counters,
 * sticky navbar state, active section tracking, back-to-top ring,
 * and the interactive hero power animation (canvas).
 */
(function (global) {
  'use strict';

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal-up');
    if (!revealEls.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = parseInt(entry.target.dataset.delay || '0', 10);
            if (delay > 0) {
              entry.target.style.transitionDelay = delay + 'ms';
            }
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  function animateCounter(el) {
    const target = parseInt(el.dataset.target || '0', 10);
    const duration = parseInt(el.dataset.duration || '1100', 10);

    if (prefersReducedMotion) {
      el.textContent = String(target);
      return;
    }

    const startTime = performance.now();
    const startVal = target > 1000 ? Math.max(target - 25, 0) : 0;

    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startVal + (target - startVal) * eased);
      el.textContent = String(current);

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = String(target);
      }
    }

    requestAnimationFrame(tick);
  }

  function initCounters() {
    const counters = document.querySelectorAll('.vx-counter');
    if (!counters.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      counters.forEach((c) => {
        c.textContent = c.dataset.target || '0';
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.45 }
    );

    counters.forEach((counter) => observer.observe(counter));
  }

  function initScrollIndicators() {
    const navbar = document.getElementById('mainNavbar');
    const progressBar = document.getElementById('scrollProgressBar');
    const backToTopBtn = document.getElementById('backToTopBtn');
    const bttRing = document.getElementById('bttRingProgress');
    const ringCircumference = 2 * Math.PI * 19; // ~119.38

    const navLinks = Array.from(document.querySelectorAll('.vx-nav-link[href^="#"]'));
    const sections = navLinks
      .map((link) => {
        const id = link.getAttribute('href').slice(1);
        const section = document.getElementById(id);
        return section ? { id, section, link } : null;
      })
      .filter(Boolean);

    function updateOnScroll() {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollRatio = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

      // Sticky navbar style
      if (navbar) {
        navbar.classList.toggle('is-scrolled', scrollY > 36);
      }

      // Top linear progress bar
      if (progressBar) {
        progressBar.style.width = (scrollRatio * 100).toFixed(2) + '%';
      }

      // Back to top visibility & circular ring
      if (backToTopBtn) {
        backToTopBtn.classList.toggle('is-visible', scrollY > 420);
      }
      if (bttRing) {
        const offset = ringCircumference * (1 - scrollRatio);
        bttRing.style.strokeDashoffset = offset.toFixed(2);
      }

      // Active navigation link highlighting
      const probeY = scrollY + 130;
      let activeId = sections.length ? sections[0].id : '';
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].section.offsetTop <= probeY) {
          activeId = sections[i].id;
        }
      }
      navLinks.forEach((lnk) => {
        const hrefId = lnk.getAttribute('href').slice(1);
        lnk.classList.toggle('active', hrefId === activeId);
      });
    }

    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(() => {
            updateOnScroll();
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
      });
    }

    updateOnScroll();
  }

  function initHeroPower() {
    if (!document.getElementById('vxPowerCanvas')) return;
    var run=true,loop=false;
    var stage=document.getElementById('vxPowerStage'),cv=document.getElementById('vxPowerCanvas'),x=cv.getContext('2d'),chips=[].slice.call(document.querySelectorAll('.vx-power-chip'));
    var W=0,H=0,dpr=1,tx=0,ty=0,mx=0,my=0,hover=-1,auto=0,last=performance.now(),T=0,orbit=0,shown=120,power=1,gl=0,glx=.5,gly=.5;
    var reduce=prefersReducedMotion;
    var lv=[45,65,100,120],active=3,pts=[],pulses=[],embers=[],sparks=[],TAU=Math.PI*2;
    function size(){dpr=Math.min(devicePixelRatio||1,2);W=stage.clientWidth;H=stage.clientHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}
    size();addEventListener('resize',size);if('ResizeObserver' in window){new ResizeObserver(size).observe(stage)}
    function P(e){var r=stage.getBoundingClientRect(),p=e.touches?e.touches[0]:e;return{x:(p.clientX-r.left)*W/r.width,y:(p.clientY-r.top)*H/r.height}}
    function hit(p){for(var i=0;i<pts.length;i++){var q=pts[i];if(Math.hypot(p.x-q.x,p.y-q.y)<q.r*1.3)return i}return -1}
    function mv(e){var p=P(e);tx=p.x/W-.5;ty=p.y/H-.5;hover=hit(p);if(hover>-1)active=hover}
    stage.addEventListener('mousemove',mv);stage.addEventListener('touchstart',mv,{passive:true});stage.addEventListener('touchmove',mv,{passive:true});
    stage.addEventListener('mouseleave',function(){tx=0;ty=0;hover=-1});
    stage.addEventListener('click',function(e){var i=hit(P(e));if(i>-1){active=i;burst(60)}});
    function geo(){return{cx:W/2,by:H*.68,rx:W*.4,ry:W*.4*.32}}
    function burst(n){var g=geo();for(var i=0;i<n;i++){var a=Math.random()*TAU,s=60+Math.random()*200;sparks.push({x:g.cx,y:g.by-H*.2,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1})}}
    function bez(t){var g=geo(),u=1-t,a=[-W*.04,H*.9],b=[W*.2,H*.98],c=[W*.2,g.by+g.ry*.4],d=[g.cx-g.rx*.14,g.by+g.ry*.05];
    return[u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]]}
    function ell(cx,cy,rx,ry,rot,a0,a1){x.beginPath();x.ellipse(cx,cy,rx,ry,rot||0,a0||0,a1===undefined?TAU:a1)}
    function logo(cx,cy,s,k){x.save();x.translate(cx,cy);x.lineCap='round';x.lineJoin='round';
    x.shadowColor='rgba(227,30,36,'+k+')';x.shadowBlur=36*k+10;x.strokeStyle='#E31E24';x.lineWidth=s*.17;
    x.beginPath();x.moveTo(-s*.5,-s*.98);x.lineTo(-s*.12,-s*.3);x.lineTo(s*.12,-s*.3);x.lineTo(s*.5,-s*.98);x.stroke();
    x.shadowColor='rgba(255,255,255,.5)';x.shadowBlur=18;x.strokeStyle='#fff';x.lineWidth=s*.18;
    x.beginPath();x.moveTo(-s*.62,-s*.8);x.lineTo(s*.62,s*.8);x.moveTo(s*.62,-s*.8);x.lineTo(-s*.62,s*.8);x.stroke();x.restore()}
    function node(q,hot){var r=q.r;x.save();x.globalAlpha=q.a;
    var gr=x.createRadialGradient(q.x-r*.3,q.y-r*.3,r*.1,q.x,q.y,r);
    if(hot){gr.addColorStop(0,'#ff6a4a');gr.addColorStop(1,'#b3121a');x.shadowColor='#E31E24';x.shadowBlur=34}else{gr.addColorStop(0,'#2a2a31');gr.addColorStop(1,'#0c0c0f')}
    x.fillStyle=gr;x.beginPath();x.arc(q.x,q.y,r,0,TAU);x.fill();x.shadowBlur=0;
    x.lineWidth=hot?2:1.2;x.strokeStyle=hot?'#ffb066':'rgba(255,255,255,.2)';x.stroke();
    x.fillStyle=hot?'#fff':'#a9a9b2';x.font='600 '+r*.5+'px Roboto,system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(q.w+'W',q.x,q.y+1);x.restore()}
    function kick(){if(!loop){loop=true;last=performance.now();requestAnimationFrame(frame)}}
    function frame(now){if(!run){loop=false;return}var dt=Math.min((now-last)/1000,.05);last=now;T+=dt*(reduce?.2:1);
    var k=1-Math.exp(-dt*7);
    if(hover<0){auto+=dt;if(auto>3){auto=0;active=(active+1)%4}}
    mx+=(tx-mx)*k;my+=(ty-my)*k;glx+=(tx+.5-glx)*k*.6;gly+=(ty+.5-gly)*k*.6;
    var target=Math.PI/2-active*Math.PI/2,d=((target-orbit+Math.PI*3)%TAU)-Math.PI;orbit+=d*(1-Math.exp(-dt*3.2));
    power+=(lv[active]/120-power)*k*.7;shown+=(lv[active]-shown)*(1-Math.exp(-dt*5));
    var g=geo(),cx=g.cx,by=g.by,rx=g.rx,ry=g.ry;
    // trail fade
    x.globalCompositeOperation='destination-out';x.fillStyle='rgba(0,0,0,.28)';x.fillRect(0,0,W,H);x.globalCompositeOperation='source-over';
    // cursor light
    var lg=x.createRadialGradient(glx*W,gly*H,0,glx*W,gly*H,W*.5);lg.addColorStop(0,'rgba(255,90,40,.10)');lg.addColorStop(1,'rgba(255,90,40,0)');x.fillStyle=lg;x.fillRect(0,0,W,H);
    x.save();x.translate(mx*-10,my*-6);
    // back platform rings
    for(var i=0;i<3;i++){var f=[.2,.55,1][i];x.lineWidth=1.2;x.strokeStyle='rgba(255,255,255,'+(.05+.04*i)+')';ell(cx,by,rx*f,ry*f);x.stroke()}
    x.setLineDash([3,9]);x.lineDashOffset=-T*26;x.strokeStyle='rgba(242,140,40,.55)';ell(cx,by,rx*.76,ry*.76);x.stroke();x.setLineDash([]);
    // ticks
    for(i=0;i<72;i++){var a=i/72*TAU+T*.06,c1=Math.cos(a),s1=Math.sin(a),long=i%6===0;x.strokeStyle='rgba(255,255,255,'+(long?.28:.1)+')';x.lineWidth=1;x.beginPath();x.moveTo(cx+c1*rx*1.04,by+s1*ry*1.04);x.lineTo(cx+c1*rx*(long?1.1:1.07),by+s1*ry*(long?1.1:1.07));x.stroke()}
    // power sweep on outer ring
    x.save();x.shadowColor='#E31E24';x.shadowBlur=18;x.lineWidth=3.5;x.lineCap='round';x.strokeStyle='#E31E24';ell(cx,by,rx,ry,0,Math.PI*.5,Math.PI*.5+TAU*power);x.stroke();x.restore();
    // platform glow disc
    var pg=x.createRadialGradient(cx,by,0,cx,by,rx*.7);pg.addColorStop(0,'rgba(227,30,36,'+(.35+.3*power)+')');pg.addColorStop(1,'rgba(227,30,36,0)');x.fillStyle=pg;ell(cx,by,rx*.7,ry*.7);x.fill();
    x.restore();
    // nodes (back)
    pts=[];var all=[];
    for(i=0;i<4;i++){var th=orbit+i*Math.PI/2,sn=Math.sin(th),dep=(sn+1)/2;all.push({i:i,w:lv[i],x:cx+Math.cos(th)*rx-mx*10,y:by+sn*ry-my*6,r:W*(.036+.03*dep),a:.45+.55*dep,dep:dep,front:sn>=0})}
    // beam
    x.save();x.translate(mx*8,my*5);x.globalCompositeOperation='lighter';
    var top=by-H*.5,bw=W*(.07+.05*power),bg=x.createLinearGradient(0,by,0,top);bg.addColorStop(0,'rgba(255,90,60,'+(.5+.3*power)+')');bg.addColorStop(.5,'rgba(227,30,36,.16)');bg.addColorStop(1,'rgba(227,30,36,0)');
    x.fillStyle=bg;x.beginPath();x.moveTo(cx-bw,by);x.lineTo(cx-bw*.35,top);x.lineTo(cx+bw*.35,top);x.lineTo(cx+bw,by);x.closePath();x.fill();
    // embers
    if(Math.random()<dt*(12+power*50))embers.push({o:(Math.random()-.5)*2,y:0,v:.18+Math.random()*.35,s:.8+Math.random()*1.8,p:Math.random()*6});
    for(i=embers.length-1;i>=0;i--){var m=embers[i];m.y+=dt*m.v*(.6+power);if(m.y>1){embers.splice(i,1);continue}
    var ex=cx+m.o*bw*(1-m.y*.7)+Math.sin(T*2+m.p)*6,ey=by-m.y*H*.5;x.fillStyle='rgba(255,'+(130+m.y*100|0)+',70,'+(1-m.y)*.9+')';x.beginPath();x.arc(ex,ey,m.s,0,TAU);x.fill()}
    x.restore();
    for(i=0;i<4;i++){if(!all[i].front){var q=all[i];pts[q.i]=q;node(q,q.i===active)}}
    // logo
    var bob=Math.sin(T*1.6)*H*.008;x.save();x.translate(mx*14,my*9);logo(cx,by-H*.27+bob,W*.115,.55+.45*power);x.restore();
    // cable
    x.save();x.translate(mx*6,my*4);x.lineCap='round';x.lineJoin='round';
    x.beginPath();var p=bez(0);x.moveTo(p[0],p[1]);for(i=1;i<=60;i++){p=bez(i/60);x.lineTo(p[0],p[1])}
    x.strokeStyle='#141418';x.lineWidth=W*.03;x.stroke();x.strokeStyle='rgba(255,255,255,.07)';x.lineWidth=W*.008;x.stroke();
    x.shadowColor='#E31E24';x.shadowBlur=14;x.strokeStyle='rgba(227,30,36,.7)';x.lineWidth=W*.005;x.stroke();x.shadowBlur=0;
    if(Math.random()<dt*(1.5+power*7))pulses.push(0);
    x.globalCompositeOperation='lighter';
    for(i=pulses.length-1;i>=0;i--){pulses[i]+=dt*(.22+power*.7);var t=pulses[i];if(t>=1){pulses.splice(i,1);burst(3);continue}
    for(var n=0;n<6;n++){p=bez(Math.max(0,t-n*.012));x.fillStyle='rgba(255,'+(170-n*20)+',90,'+(1-n/6)+')';x.beginPath();x.arc(p[0],p[1],W*.008*(1-n/9),0,TAU);x.fill()}}
    x.globalCompositeOperation='source-over';
    p=bez(1);x.fillStyle='#cfcfd6';x.fillRect(p[0]-W*.014,p[1]-W*.018,W*.05,W*.036);x.fillStyle='#E31E24';x.fillRect(p[0]+W*.026,p[1]-W*.018,W*.008,W*.036);x.restore();
    // nodes (front)
    for(i=0;i<4;i++){if(all[i].front){q=all[i];pts[q.i]=q;node(q,q.i===active)}}
    // sparks
    x.globalCompositeOperation='lighter';
    for(i=sparks.length-1;i>=0;i--){var s=sparks[i];s.l-=dt*1.2;if(s.l<=0){sparks.splice(i,1);continue}s.x+=s.vx*dt;s.y+=s.vy*dt;s.vx*=.97;s.vy*=.97;x.fillStyle='rgba(255,'+(110+s.l*100|0)+',50,'+s.l+')';x.beginPath();x.arc(s.x,s.y,1.6,0,TAU);x.fill()}
    x.globalCompositeOperation='source-over';
    // readout
    x.textAlign='left';x.textBaseline='alphabetic';x.fillStyle='#fff';x.font='800 '+W*.1+'px Roboto,system-ui,sans-serif';x.fillText(Math.round(shown)+'W',W*.06,H*.15);
    x.fillStyle='#8d8d97';x.font='400 '+W*.026+'px Roboto,system-ui,sans-serif';x.fillText('Max output',W*.062,H*.19);
    for(i=0;i<chips.length;i++){var dd=+chips[i].dataset.depth;chips[i].style.transform='translate('+(mx*dd).toFixed(1)+'px,'+(my*dd+Math.sin(T*1.2+i*2)*5).toFixed(1)+'px)'}
    requestAnimationFrame(frame)}
    kick();
    if('IntersectionObserver' in window){new IntersectionObserver(function(e){run=e[0].isIntersecting;if(run)kick()},{threshold:.05}).observe(stage)}
  }

  global.VidyutXAnimations = {
    init: function () {
      initScrollReveal();
      initCounters();
      initScrollIndicators();
      initHeroPower();
    }
  };
})(window);
