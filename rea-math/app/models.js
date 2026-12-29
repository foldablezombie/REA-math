function draw(){
  const step=position-1;
  const b=mode[step],ink='#4339b1',accent=b===(step===0?0:1)?'#007461':'#b25523';
  document.querySelectorAll('[data-mode]').forEach((el,i)=>{el.setAttribute('aria-pressed',String(b===i));el.onclick=()=>{mode[step]=i;draw()}});
  const dot=(x,y,id)=>'<circle cx="'+x+'" cy="'+y+'" r="29" fill="#fff" stroke="'+ink+'" stroke-width="2.5"/>'+label(x,y+7,id,ink,23);
  const label=(x,y,s,fill=ink,size=20)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" font-family="Georgia,serif" fill="'+fill+'">'+s+'</text>';
  const edge=(d,c=ink)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="2.5" marker-end="url(#arrow'+(c===ink?0:1)+')"/>';
  const p=(path,c)=>'<path d="'+path+'" fill="none" stroke="'+c+'" stroke-width="2.5"/>';
  let svg,math,results;
  if(step===0){
    svg=dot(80,101,'e₁')+dot(269,101,'e₂')+dot(458,101,'e₃')+edge('M111 101H231')+edge('M300 101H420')+label(170,87,'¼')+label(360,87,'¼')+
      (b?edge('M458 70 C458 11 80 11 80 63',accent)+label(270,24,'¼',accent):edge('M489 101H545',accent)+label(564,108,'0',accent,25));
    math=['S(x,y,z) = ('+(b?'z/4':'0')+', x/4, y/4)','ξ = (1,1,0)','ζ = (−1,0,1)'];results=[b?'0':'1/16',b?'S³ = I/64':'S³ = 0'];
  }else if(step===1){
    const n=b?4:1;
    svg=label(288,39,'(1 − X²)(1 + X²/4)'+(b?'⁴':''),ink,28)+p('M92 112H488','#b4bbda');
    for(let i=0;i<n;i++)svg+='<rect x="'+(103+i*93)+'" y="76" width="88" height="30" rx="5" fill="'+ink+'"/>'+label(147+i*93,97,'+¼','#fff');
    svg+=label(91,140,'−1')+label(488,140,'0')+edge('M94 63H'+(94+93*n),accent);
    math=['−1 + '+n+' × ¼ = '+(b?'0':'−¾')];results=[b?'0':'−3/4',b?'−5X⁴/8':'−3X²/4'];
  }else if(step===2){
    svg=dot(93,81,'x')+edge('M123 71L249 40')+edge('M123 91L249 122')+label(300,46,'x / √2')+label(300,129,'x / √2')+edge('M347 39L468 72',accent)+(b?edge('M347 122L468 91',accent):'')+dot(507,81,'x');
    math=[b?'(2‖x‖² + 2‖y‖²)/2 = ‖x‖² + ‖y‖²':'2‖x‖² ≤ 2(‖x‖² + ‖y‖²)'];results=b?['≤ 1','≤ 1']:['≤ 2','≤ 16'];
  }else{
    const pts=fn=>Array.from({length:8},(_,i)=>(i?'L':'M')+(60+i*64)+' '+(137-108*fn(i))).join(' ');
    svg=p('M60 12V137H532','#969dbd')+p(pts(i=>2**(-i)),ink)+p(pts(i=>b?.25:2**(-i-1)),accent)+label(549,143,'k')+label(36,36,'1')+label(34,142,'0')+label(373,54,'2⁻ᵏ',ink,21)+label(373,96,b?'¼':'2⁻ᵏ⁻¹',accent,19);
    math=['εₖ = 2⁻ᵏ','cₖ = '+(b?'1/4':'2⁻ᵏ⁻¹'),'cₖ ≤ εₖ ?'];results=[b?'1/4':'0','0'];
  }
  $('drawing').innerHTML='<svg viewBox="0 0 580 156" aria-hidden="true"><defs>'+[ink,accent].map((c,i)=>'<marker id="arrow'+i+'" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="'+c+'"/></marker>').join('')+'</defs>'+svg+'</svg>';
  $('formula').innerHTML=math.map(s=>'<span>'+esc(s)+'</span>').join('');
  $('result').innerHTML=results.map((x,i)=>'<div><div class="minor">'+t[(i?'y':'x')+step]+'</div><strong>'+esc(x)+'</strong></div>').join('');
  $('why').textContent=t['r'+step+b];
}
