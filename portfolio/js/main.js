document.getElementById('f').addEventListener('submit',function(ev){
  ev.preventDefault();
  var n=document.getElementById('n').value,e=document.getElementById('e').value,m=document.getElementById('m').value;
  var body=m+'\n\nFrom: '+n+' ('+e+')';
  location.href='mailto:dwivediaman385@gmail.com?subject='+encodeURIComponent('Portfolio message from '+n)+'&body='+encodeURIComponent(body);
});

(function(){
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var bar=document.getElementById('progress');
function sc(){var h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'}
addEventListener('scroll',sc,{passive:true});sc();
var links=[].slice.call(document.querySelectorAll('nav ul a'));
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('main section[id]').forEach(function(s){so.observe(s)});
if(rm)return;
var words=['Web Developer','Problem Solver','B.Tech IT Student','Lifelong Learner'],wi=0,ci=0,del=false,el=document.getElementById('typed');
(function tick(){var w=words[wi];ci+=del?-1:1;el.textContent=w.slice(0,ci);var d=del?45:85;
if(!del&&ci===w.length){del=true;d=1400}else if(del&&ci===0){del=false;wi=(wi+1)%words.length;d=300}setTimeout(tick,d)})();
var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('section h2,section .lead,.card,.timeline li,.facts div,.links li').forEach(function(n,i){n.classList.add('rv');n.style.transitionDelay=(i%4)*80+'ms';ro.observe(n)});
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var to=+e.target.dataset.to,suf=e.target.dataset.suf||'',pad=e.target.dataset.fmt==='0',s=null;
(function f(ts){s=s||ts;var p=Math.min((ts-s)/1200,1),v=Math.round(to*(1-Math.pow(1-p,3)));e.target.textContent=(pad&&v<10?'0':'')+v+(p===1?suf:'');if(p<1)requestAnimationFrame(f)})(performance.now())})},{threshold:.6});
document.querySelectorAll('[data-to]').forEach(function(n){co.observe(n)});
})();

(function(){
var T={"sweetbite": "SweetBite Bakery", "calculator": "Digital Calculator Pro", "idcard": "College ID Card Studio", "tictactoe": "Tic Tac Toe"};
var box=document.getElementById("demo"),fr=document.getElementById("dframe"),ti=document.getElementById("dtitle"),last=null;
function open(k,from){last=from;ti.textContent=T[k]+" — live demo";fr.src="projects/"+k+".html";box.hidden=false;document.body.classList.add("lock");document.getElementById("dclose").focus()}
function close(){box.hidden=true;fr.src="about:blank";document.body.classList.remove("lock");if(last)last.focus()}
document.querySelectorAll("[data-demo]").forEach(function(c){c.addEventListener("click",function(){open(c.dataset.demo,c)});c.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();open(c.dataset.demo,c)}})});
document.getElementById("dclose").addEventListener("click",close);
box.addEventListener("click",function(e){if(e.target===box)close()});
addEventListener("keydown",function(e){if(e.key==="Escape"&&!box.hidden)close()});
})();

