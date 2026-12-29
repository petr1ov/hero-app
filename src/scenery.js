const el=t=>document.querySelector(t)
let seed=777,r=()=> (seed=seed*16807%2147483647)/2147483647
function draw(id,n,f){el('#'+id).innerHTML=Array.from({length:n},(_,i)=>f(i)).join('')}
draw('stars',235,i=>'<circle class="spark" style="animation-delay:-'+r()*4+'s" fill="#fff3cd" cx="'+(i<160?760*r():2300*r()-770)+'" cy="'+330*r()+'" r="'+r()*1.5+'"/>')
draw('hills',3,i=>'<path fill="'+['#986d79','#515775','#28465d'][i]+'" d="M-1400 505 '+Array.from({length:361},(_,k)=>'L'+(10*k-1400)+' '+(464+i*16-(1-Math.sin(k/9-i*.7))*43-r()*12)).join(' ')+'V505Z"/>')
draw('sea',1250,i=>{let y=r(),x=i<750?r()*800-20:r()*2300-770;return '<path opacity="'+(.12+r()*.55)+'" stroke="'+(Math.abs(x-223)<r()*74?'#ffcd90':'#81bfcb')+'" stroke-width="'+(1+y*2)+'" d="M'+x+' '+(503+y*y*390)+'h'+(r()*40+4)+'"/>'})
draw('trees',46,i=>{let x=615+r()*155,s=.25+r()*1.5;return '<use href="#pine" fill="#102c3c" transform="translate('+x+' '+(455-(x-615)*.55-52*s)+') scale('+s+')"/>'})
function fit(){
 let svg=el('#story'),w=innerWidth,h=innerHeight
 if(!wide){w=innerWidth>850?innerWidth*.52:innerWidth;h=innerWidth>850?h:Math.min(360,Math.max(195,h*.34))}
 let ratio=w/h, width=Math.max(ratio<.65?680:760,ratio*570),height=width/ratio
 svg.setAttribute('viewBox',[(760-width)/2,495-height/2,width,height].join(' '))
 svg.setAttribute('preserveAspectRatio','xMidYMid slice')
}
onresize=()=>{fit();frameSize()}
