var curP=null,curI=0;

// Project image map - multiple images per project
var PROJ_IMGS = {
  0: ['images/email_2.png','images/email_1.png','images/email_3.png'],
  1: ['images/calendar_1.png','images/calendar_2.png','images/calendar_3.png'],
  2: ['images/asana_1.png','images/asana_2.png','images/asana_3.png','images/asana_4.png'],
  3: ['images/trello_1.png','images/trello_2.png','images/trello_3.png','images/trello_4.png'],
  4: ['images/clickup_1.png','images/clickup_2.png','images/clickup_3.png','images/clickup_4.png'],
  5: ['images/monday_1.png','images/monday_2.png','images/monday_3.png','images/monday_4.png'],
  6: ['images/airtable_1.png','images/airtable_2.png','images/airtable_3.png','images/airtable_4.png'],
  7: ['images/travel_1.png'],
  8: ['images/leadgen_1.png'],
  9: ['images/leadgen_2.png'],
  10: ['images/sop_2.png','images/sop_1.png'],
  11: ['images/meeting_1.png','images/meeting_2.png']
};

var CERT_IMGS = {
  0: 'images/cert_asana.png',
  1: 'images/cert_upwork.png',
  2: 'images/cert_vsavvy.jpg',
  3: 'images/cert_coursera.png'
};

function openP(idx){
  curP=idx; curI=0;
  var card=document.querySelector('.pcard[data-idx="'+idx+'"]');
  if(!card) return;
  document.getElementById('lbcat').textContent=card.querySelector('.pcat').textContent;
  document.getElementById('lbtitle').textContent=card.querySelector('.ptitle').textContent;
  document.getElementById('lbdesc').textContent=card.querySelector('.pdesc').textContent;
  document.getElementById('lbmet').textContent=card.querySelector('.pmetric').textContent;
  document.getElementById('lbtools').innerHTML=Array.from(card.querySelectorAll('.ptool')).map(function(t){
    return '<span class="lbtool">'+t.textContent+'</span>';
  }).join('');
  renderImgs(idx);
  document.getElementById('lb').classList.add('open');
  document.body.style.overflow='hidden';
}

function renderImgs(idx){
  var imgs=PROJ_IMGS[idx]||[];
  var w=document.getElementById('lbimgs');
  var d=document.getElementById('lbdots');
  if(imgs.length){
    w.innerHTML=imgs.map(function(s){return'<img src="'+s+'" alt="screenshot" loading="lazy">';}).join('');
    d.innerHTML=imgs.length>1?imgs.map(function(_,i){return'<button class="lbd'+(i===0?' on':'')+'" data-i="'+i+'"></button>';}).join(''):'';
    document.getElementById('lbprv').style.display=imgs.length>1?'flex':'none';
    document.getElementById('lbnxt').style.display=imgs.length>1?'flex':'none';
  } else {
    w.innerHTML='<div style="color:rgba(255,255,255,0.3);padding:60px;text-align:center;">Screenshots coming soon.</div>';
    d.innerHTML='';
    document.getElementById('lbprv').style.display='none';
    document.getElementById('lbnxt').style.display='none';
  }
}

function openC(idx){
  var src=CERT_IMGS[idx];
  var card=document.querySelector('.ccard[data-cert="'+idx+'"]');
  if(!src||!card) return;
  curP=null;
  document.getElementById('lbcat').textContent=card.querySelector('.cissuer').textContent;
  document.getElementById('lbtitle').textContent=card.querySelector('.cname').textContent;
  document.getElementById('lbdesc').textContent='';
  document.getElementById('lbmet').textContent='';
  document.getElementById('lbtools').innerHTML='';
  document.getElementById('lbdots').innerHTML='';
  document.getElementById('lbprv').style.display='none';
  document.getElementById('lbnxt').style.display='none';
  document.getElementById('lbimgs').innerHTML='<img src="'+src+'" alt="certificate" style="max-height:70vh;max-width:90vw;object-fit:contain;" loading="lazy">';
  document.getElementById('lb').classList.add('open');
  document.body.style.overflow='hidden';
}

function closeLB(){
  document.getElementById('lb').classList.remove('open');
  document.body.style.overflow='';
  curP=null;
}

function goTo(i){
  var imgs=document.querySelectorAll('#lbimgs img');
  if(imgs[i]) imgs[i].scrollIntoView({behavior:'smooth',inline:'center'});
  document.querySelectorAll('.lbd').forEach(function(d,j){d.classList.toggle('on',j===i);});
  curI=i;
}
function prev(){if(curP===null)return;var n=(PROJ_IMGS[curP]||[]).length;goTo((curI-1+n)%n);}
function next(){if(curP===null)return;var n=(PROJ_IMGS[curP]||[]).length;goTo((curI+1)%n);}

document.addEventListener('DOMContentLoaded',function(){

  document.getElementById('pgrid').addEventListener('click',function(e){
    var c=e.target.closest('.pcard');
    if(c) openP(parseInt(c.dataset.idx));
  });

  document.getElementById('cgrid').addEventListener('click',function(e){
    var c=e.target.closest('.ccard');
    if(c) openC(parseInt(c.dataset.cert));
  });

  document.getElementById('lbx').addEventListener('click',closeLB);
  document.getElementById('lbprv').addEventListener('click',prev);
  document.getElementById('lbnxt').addEventListener('click',next);
  document.getElementById('lb').addEventListener('click',function(e){if(e.target===this)closeLB();});
  document.getElementById('lbdots').addEventListener('click',function(e){
    var b=e.target.closest('.lbd');
    if(b) goTo(parseInt(b.dataset.i));
  });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape') closeLB();
    else if(e.key==='ArrowLeft') prev();
    else if(e.key==='ArrowRight') next();
  });

  // Mobile nav
  document.getElementById('ntog').addEventListener('click',function(){
    this.classList.toggle('open');
    document.getElementById('mmenu').classList.toggle('open');
  });
  document.querySelectorAll('.mmenu a').forEach(function(a){
    a.addEventListener('click',function(){
      document.getElementById('mmenu').classList.remove('open');
      document.getElementById('ntog').classList.remove('open');
    });
  });

  // Nav shadow on scroll
  window.addEventListener('scroll',function(){
    document.getElementById('mainNav').classList.toggle('scrolled',window.scrollY>40);
  },{passive:true});

  // Scroll reveal
  var ro=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target);}});
  },{threshold:0.1,rootMargin:'0px 0px -30px 0px'});
  document.querySelectorAll('.rv').forEach(function(el){ro.observe(el);});

  // Stagger project and cert cards
  document.querySelectorAll('.pcard,.ccard').forEach(function(el,i){
    el.style.opacity='0';
    el.style.transform='translateY(24px)';
    el.style.transition='opacity 0.55s cubic-bezier(0.16,1,0.3,1) '+(i%3*0.1)+'s,transform 0.55s cubic-bezier(0.16,1,0.3,1) '+(i%3*0.1)+'s,box-shadow 0.3s,transform 0.3s';
    ro.observe(el);
  });

  // Counter animation
  var co=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        var el=e.target,n=parseInt(el.dataset.n),s=el.dataset.s||'';
        if(!isNaN(n)){
          var c=0,step=Math.max(1,Math.ceil(n/40));
          var t=setInterval(function(){c=Math.min(c+step,n);el.textContent=c+s;if(c>=n)clearInterval(t);},40);
        }
        co.unobserve(el);
      }
    });
  },{threshold:0.5});
  document.querySelectorAll('.rnum[data-n]').forEach(function(el){co.observe(el);});

});
