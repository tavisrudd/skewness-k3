'use strict';
function createGuide($,element,jump,root){
  const model=$('model'),controls=$('choices'),caption=$('caption');
  const lessons={
    window:['Near zero, doubling the tolerance roughly doubles the probability','The corner at zero','local approximation',
      'Take six independent observations from one normal distribution. Subtract the sample mean and divide the centered third moment by the second moment raised to the power 3/2. This is the signed skewness \\(G\\).',
      'Symmetry alone gives equal chances of positive and negative skewness. The height \\(d\\) tells us how often \\(G\\) is close to zero. The paper proves \\(d=0.68910\\ldots\\) and gives its exact value as a product of Gamma values. The slopes give the first correction.',
      'cor:corner'],
    nodes:['Twenty critical samples give ten nodes','Three against three','exact partitions',
      'Centering and normalizing leaves a point on a four-dimensional sphere. At zero skewness, the critical samples have three equal positive entries and three equal negative entries. The first variation vanishes because all six squares agree.',
      'Antipodal samples give the same projective point. Fix the last entry positive and choose two more positive entries. The ten choices give the ten nodes of the Segre cubic. Together their twenty lifts account for the corner of the density.',
      'prop:spherical-density'],
    quartic:['The quartic vanishes in five projective directions','A section through a zero','exact section',
      'The paper parametrizes the zero-skewness cubic by quadrics. The density becomes a constant times the integral of 1/Q on a three-sphere in the space of five coordinates that sum to zero.',
      'This circle starts at the normalized vector (4, −1, −1, −1, −1) and turns toward the normalized vector (0, 1, −1, 0, 0). On the unit sphere Q = (13 − 20∑uᵢ⁴)/8. The five permutations of the first direction and their negatives are all the zeros.',
      'prop:absolute-residue'],
    resolve:['The blowup separates the real domain from the pole','Directions at a node','chart schematic',
      'At each quartic node the leading quadratic term is positive definite. Every real line through the node contributes a direction. The blowup records those directions separately on an exceptional plane. The drawing shows a two-dimensional slice.',
      'In the chart (r, rv₁, rv₂), both the volume element and the denominator acquire a factor r². These factors cancel. The remaining conic at r = 0 has no real points. The resolved complex surface S is a smooth K3, and the residue supplies its two-form.',
      'prop:real-cycle'],
    lattice:['Only two opposite lattice points fit the cycle','The dual lattice','integer constraint',
      'The projected square starts at −1. Each of five disjoint vanishing spheres has square −2 and meets the cycle with intersection ±1. Removing each component adds ½, giving −1 + 5/2 = 3/2.',
      'Hashimoto’s lattice has diagonal entries 6 and 20. The integral pairings m and n must satisfy m²/6 + n²/20 = 3/2. Reducing modulo 3 forces m to be a multiple of 3. At m = 0 we would need n² = 30. Only m = ±3 and n = 0 remain.',
      'prop:odd-valuations'],
    primes:['The odd factors cancel in the period ratio','Two differential comparisons','valuation identity',
      'Two products of elliptic curves give comparison factors c₁₃ and c₂₅. Descent makes the twelfth power of their product rational. With D the proposed Gamma value, the comparison gives R = (d/D)²⁴ = 5¹² |(c₁₃c₂₅)¹²|.',
      'At every odd prime p each comparison has valuation −½ times the valuation of 5. At five the two contributions cancel the prefactor. At all other odd primes all three terms vanish. A positive rational number with no odd factors must be a power of two.',
      'lem:intervals'],
    bounds:['Only one power of two fits the certified interval','The last possible exponent','certified bounds',
      'The sphere integral bounds d. An independent product expansion bounds D. The rational certificate gives 0.951 < (d/D)²⁴ < 1.068. The horizontal scale is logarithmic, with equal steps for consecutive powers of two.',
      'The previous argument forces this ratio to equal 2ᵏ for an integer k. Its neighbours ½ and 2 both lie outside the interval. Thus k = 0 and positivity gives d = D. This is why modest numerical precision proves an exact identity.',
      'thm:central-density']
  };
  const blue='var(--blue)',red='var(--rust)',ink='var(--ink)',soft='var(--muted)',rule='var(--rule)',paper='var(--paper)';
  let scene,state,identify;
  const {PI,sin,cos,sqrt}=Math;
  const signed=n=>String(n).replace('-','−');
  const path=(d,c=blue,w=2,fill='none',extra='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" ${extra}/>`;
  const line=(x,y,X,Y,c=soft,w=1,dash='')=>path(`M${x} ${y} L${X} ${Y}`,c,w,'none',dash?`stroke-dasharray="${dash}"`:'');
  const dot=(x,y,r,c=blue,f=c,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" stroke-width="1.6" fill="${f}" ${extra}/>`;
  const text=(x,y,t,c=ink,form='',scope='')=>`<text x="${x}" y="${y}" fill="${c}" data-form-key="${form}" data-section="${scope}">${t}</text>`;
  function mark(){
    if(!identify)return;
    for(const el of model.querySelectorAll('text[data-section]:not([data-section=""])')){
      identify(el,el.dataset.formKey,'sec:'+el.dataset.section);
    }
  }
  function picture(h,g,desc){
    model.innerHTML=`<svg viewBox="0 0 390 ${h}" role="${scene==='nodes'?'group':'img'}" aria-label="${desc}">${g}</svg>`;
    mark();
  }
  function slider(name,min,max,step,format,paint){
    const label=element('label','','track'),input=element('input'),out=element('output'),title=element('span');
    title.innerHTML=name.replace(/ ([a-z])$/,' <i>$1</i>');
    Object.assign(input,{type:'range',min,max,step,value:state});
    function update(){state=+input.value;out.value=format(state);paint(state)}
    input.oninput=update;
    label.append(title,input,out);controls.append(label);update();
  }
  function choose(names,paint){
    const buttons=names.map((name,i)=>{
      const b=element('button',name);
      b.onclick=()=>select(i);controls.append(b);return b;
    });
    function select(i){
      state=i;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));paint(i);
    }
    select(state);
  }
  const it=name=>`<tspan font-style="italic">${name}</tspan>`;
  function windowPlot(h){
    const d=.68910, X=t=>200+1000*t, Y=t=>39+Math.abs(t)*960, level=v=>39+(d-v)*2304;
    const floor=185;
    // The axis starts near 0.63, far above zero, so the shading marks an interval and not an area.
    let g=line(27,floor,365,floor)+line(200,23,200,192,soft,1,'4 4')+line(27,30,27,floor-14)+path(`M27 ${floor-14} l-5 3 l10 4 l-10 4 l5 3`,soft,1);
    for(const v of [.68,.66,.64])g+=line(24,level(v),30,level(v))+`<text x="34" y="${level(v)+5}" fill="${soft}" text-anchor="start">${v.toFixed(2)}</text>`;
    g+=`<rect x="${X(-h)}" y="30" width="${X(h)-X(-h)}" height="${floor-30}" fill="${red}" fill-opacity=".12"/>`;
    g+=line(X(-h),30,X(-h),floor,red)+line(X(h),30,X(h),floor,red);
    g+=path(`M${X(-.135)} ${Y(.135)} L200 39 L${X(.135)} ${Y(.135)}`,blue,2.2,'none','stroke-dasharray="7 4"')+dot(200,39,3.5);
    g+=text(200,17,it('d')+' = 0.68910…',blue,'d','intro');
    g+=text(150,138,'slope 5/12',soft)+text(250,138,'slope −5/12',soft)+text(376,191,it('G'),ink,'G','intro');
    g+=text(X(-h),208,'−'+it('h'),red,'h','intro')+text(X(h),208,it('h'),red,'h','intro');
    picture(214,g,'Two tangents meeting in a corner at zero, on a cut vertical axis, with the interval from −h to h marked');
    const flat=2*h*d,bent=flat-5*h*h/12,percent=p=>(100*p).toFixed(2)+'%';
    const table=element('table','','window-sums');
    table.innerHTML=`<caption>Probability that |<i>G</i>| &lt; <i>h</i></caption>`+
      `<tr><th>From the height alone</th><td>2<i>dh</i></td><td>${percent(flat)}</td></tr>`+
      `<tr><th>With the corner</th><td>2<i>dh</i> − (5/12)<i>h</i>²</td><td>${percent(bent)}</td></tr>`+
      `<tr class="cost"><th>What the corner costs</th><td>(5/12)<i>h</i>²</td><td>${percent(5*h*h/12)}</td></tr>`;
    model.append(table);
    caption.innerHTML='The band marks the interval |<i>G</i>| &lt; <i>h</i>. Its area is not the probability, because the vertical axis is cut. The dashed lines are the tangents at zero. The density itself is not a triangle.';
  }
  // One representative of each antipodal pair has entry six positive.
  const pairs=[];
  for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)pairs.push([i,j,5]);
  function nodes(index){
    const [i,j]=pairs[index];
    let g='';
    function partition(x,y,r,set){
      const pts=Array.from({length:6},(_,k)=>[x+r*sin(k*PI/3),y-r*cos(k*PI/3)]);
      let a=dot(x,y,r,rule,'none');
      for(const positive of [true,false]){
        const c=positive?red:blue;
        a+=path('M'+pts.filter((_,k)=>set.includes(k)===positive).map(p=>p.join(' ')).join('L')+'Z',c,r>40?2.4:1.5,c,'fill-opacity=".07"');
      }
      pts.forEach(([X,Y],k)=>{
        a+=dot(X,Y,r>40?11:2,set.includes(k)?red:blue);
        if(r>40)a+=text(X,Y+5,k+1,paper);
      });
      return a;
    }
    g+=partition(98,92,68,pairs[index]);
    g+=text(278,58,'Positive triple',red)+text(278,83,[i+1,j+1,6].join('   ·   '),red);
    const other=[1,2,3,4,5].filter(n=>n!==i+1&&n!==j+1);
    g+=text(278,119,'Negative triple',blue)+text(278,144,other.join('   ·   '),blue);
    pairs.forEach((set,k)=>{
      const x=47+74*(k%5),y=218+68*Math.floor(k/5);
      g+=`<g data-choice="${k}" role="button" tabindex="0" aria-pressed="${index===k}" aria-label="Positive positions ${set.map(i=>i+1).join(', ')}">`+
        dot(x,y,32,index===k?red:'transparent','transparent','class="rim"')+partition(x,y,23,set)+'</g>';
    });
    picture(325,g,'Ten partitions of six positions into triples. Choose a partition.');
    for(const b of model.querySelectorAll('[data-choice]')){
      const pick=focus=>{state=+b.dataset.choice;nodes(state);if(focus)model.querySelector(`[data-choice="${state}"]`).focus({preventScroll:true})};
      b.onclick=()=>pick(false);
      b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(true)}};
    }
    caption.textContent=j===4?'Positions 5 and 6 agree. This is one of the four rows in the split-square comparison.':'Positions 5 and 6 have opposite signs. Select a triple containing both to see the link to the four passes.';
  }
  function quartic(deg){
    // Orthonormal basis of this particular section of S(U).
    const values=a=>[4,-1,-1,-1,-1].map((v,i)=>v*cos(a)/sqrt(20)+[0,1,-1,0,0][i]*sin(a)/sqrt(2));
    const Q=a=>(13-20*values(a).reduce((s,x)=>s+x**4,0))/8;
    const a=deg*PI/180, X=t=>195+t*95,Y=y=>237-y*96;
    let g=line(20,71,372,71,soft);
    values(a).forEach((v,i)=>{
      const x=53+71*i;
      g+=line(x,71,x,71-58*v,v<0?red:blue,15)+text(x,149,signed(v.toFixed(2)));
    });
    g+=line(25,237,363,237)+line(195,166,195,237,rule)+text(24,180,'Q',blue,'Q','sphere');
    g+=path('M'+Array.from({length:181},(_,i)=>{
      const t=PI*(i-90)/180;
      return [X(t),Y(Q(t))].join(' ');
    }).join('L'));
    g+=dot(X(a),Y(Q(a)),5,red)+text(46,260,'−90°')+text(195,260,'0°')+text(345,260,'90°');
    picture(270,g,'Five coordinates on a unit circle of the centered space, and the quartic evaluated on that section');
    caption.textContent=deg===0?'Q = 0 at the frame point. The reciprocal diverges here, but its integral in three dimensions is finite.':
      'Q = '+Q(a).toFixed(5)+'. The five coordinates sum to zero and their squares sum to one. Move to 0° to reach a quartic node.';
  }
  function resolve(deg){
    const t=deg*PI/180;
    let g=text(96,27,'At the node')+text(289,27,'After blowup');
    for(const angle of [-50,-25,0,25,50]){
      const a=angle*PI/180, y=130-54*Math.tan(a);
      g+=line(42,260-y,150,y,rule,2)+line(231,y,358,y,rule,2);
    }
    const v=Math.tan(t),y=130-54*v;
    g+=line(42,260-y,150,y,blue,2.5)+dot(96,130,5,red)
       +line(290,55,290,205,red,2)+line(231,y,358,y,blue,2.5)+dot(290,y,5,red)
       +text(96,228,'z = 0')+text(290,228,'r = 0',red)+text(195,268,'η extends across r = 0',blue,'\\eta','residue');
    picture(285,g,'An ordinary double point and a schematic blowup chart. Each line acquires a distinct point on the exceptional set.');
    caption.textContent='Slope '+signed(v.toFixed(2))+'. On the left every line passes through one point. On the right its slope chooses a point on the exceptional set.';
  }
  function lattice(m){
    const X=x=>195+x*47, Y=y=>140-y*21;
    let g=line(24,140,365,140)+line(195,12,195,268);
    for(let i=-3;i<=3;i++)for(let j=-6;j<=6;j++){
      g+=dot(X(i),Y(j),i===m?2.2:1.6,i===m?blue:rule);
    }
    const n=sqrt((90-10*m*m)/3);
    g+=`<ellipse cx="195" cy="140" rx="141" ry="${sqrt(30)*21}" stroke="${blue}" stroke-width="2" fill="none"/>`
       +line(X(m),13,X(m),267,red,1.3,'4 3')+text(378,146,'m',ink,'m','cycle')+text(212,17,'n',ink,'n','cycle');
    for(const i of [-3,3])g+=dot(X(i),Y(0),5,blue,paper)+text(X(i),286,signed(i));
    for(const j of [-n,n])g+=dot(X(m),Y(j),4.5,red);
    picture(295,g,'Only minus three and plus three on the horizontal axis give integer points on the ellipse');
    caption.textContent=n===0?'n = 0. This point gives '+(m<0?'−':'+')+'½ e₆. The two orientations give the same absolute period.':
      'The ellipse requires n ≈ ±'+n.toFixed(3)+'. Neither intersection lies on a lattice point.';
  }
  function primes(index){
    const five=index===0;
    let g=text(195,27,five?'At p = 5':'At every odd p ≠ 5',blue);
    const steps=[five?12:0,five?-6:0,five?-6:0];
    let sum=0;
    const Y=v=>199-11*v;
    g+=line(16,199,376,199);
    steps.forEach((delta,i)=>{
      const x=64+i*130;
      if(i)g+=line(x-104,Y(sum),x-26,Y(sum),soft,1,'4 3');
      g+=line(x,Y(sum),x,Y(sum+delta),delta<0?red:blue,50)
        +text(x,Y(sum+delta/2)+6,delta>0?'+12':signed(delta),delta?paper:ink);
      if(!delta)g+=line(x-25,213,x+25,213,blue,2);
      sum+=delta;
      g+=text(x,238,['5¹²','c₁₃¹²','c₂₅¹²'][i],ink,['','c_{13}','c_{25}'][i],'odd');
    });
    g+=text(195,277,'Valuation of R   0',blue,'R','odd');
    picture(292,g,'Prime valuations of the three factors in the rational ratio, summing to zero');
    caption.textContent=five?'The factor 5¹² contributes +12. Each twelfth power of a comparison factor contributes −6.':'Away from five, each odd valuation already vanishes. The comparison gives no such conclusion at two.';
  }
  function bounds(k){
    const X=v=>195+81*Math.log2(v);
    let g=text(195,25,'R = (d / D)²⁴',blue,'R','bounds')+line(20,91,370,91);
    for(let i=-2;i<=2;i++){
      const x=X(2**i);
      g+=dot(x,91,i===k?7:4,i===k?red:blue)+text(x,73,['¼','½','1','2','4'][i+2]);
    }
    const l=X(.951),r=X(1.068);
    g+=path(`M${l} 82V108L61 172H329L${r} 108V82Z`,blue,1,blue,'fill-opacity=".09"');
    g+=line(61,172,329,172,blue,3)+dot(61,172,4,blue,paper)+dot(329,172,4,blue,paper);
    const one=61+(329-61)*Math.log(1/.951)/Math.log(1.068/.951);
    g+=dot(one,172,5,red)+text(61,197,'0.951')+text(one,197,'1')+text(329,197,'1.068')
      +text(195,241,k===0?'½ < 1 < 2':(k<0?'Too small':'Too large'),k===0?blue:red);
    picture(258,g,'The open interval from 0.951 to 1.068 contains one integer power of two');
    caption.textContent=k===0?'The highlighted power 2⁰ = 1 is the only possibility. Both quantities are positive, so d = D.':
      'The candidate '+2**k+' is outside the certified interval. All powers farther in this direction are excluded as well.';
  }
  function draw(){
    controls.replaceChildren();
    const degrees=v=>signed(v)+'°';
    switch(scene){
      case 'window':slider('Tolerance h',5,120,5,v=>(v/1000).toFixed(3),v=>windowPlot(v/1000));break;
      case 'nodes':nodes(state);break;
      case 'quartic':slider('Angle',-90,90,1,degrees,quartic);break;
      case 'resolve':slider('Direction',-50,50,1,degrees,resolve);break;
      case 'lattice':slider('Integer m',-3,3,1,signed,lattice);break;
      case 'primes':choose(['p = 5','Other odd primes'],primes);break;
      case 'bounds':slider('Exponent k',-2,2,1,signed,bounds);break;
    }
  }
  function show(key,claim,node,renderMath){
    const step=profile.visuals[key];
    scene=step?.scene;
    if(!step)return;
    if(!scene)return showPlate($,element,step,node);
    const plate=step.plate;
    state={window:100,nodes:3,quartic:23,resolve:25,lattice:3,primes:0,bounds:0}[scene];
    const [title,heading,kind,intro,lesson,next]=lessons[scene];
    $('number').textContent=node.number;
    $('page').href=pdf(node.page);$('page').textContent='Paper · p. '+node.page+' ↗';
    $('guideTitle').textContent=title;$('figtitle').textContent=heading;$('kind').textContent=kind;
    for(const a of root.querySelectorAll('.chapters a:not(#indexLink)')){
      if(profile.visuals[a.hash.slice(1)]?.scene===scene)a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    }
    $('plate').hidden=!plate;
    if(plate){
      $('plate').href=doc+'visual_proof/skewness_visual_proof.pdf#page='+(plate+1);
      $('plate').textContent='Visual guide · plate '+plate;
    }
    $('text').replaceChildren(element('h3',title),element('p',intro),element('p',lesson));
    if(scene==='nodes'){
      const link=element('a','See the four sign rows in the split square →');
      link.href='paper/kuramoto-split-square-barrier/read/#sec:appendix';
      const p=element('p');p.append(link);$('text').append(p);
    }
    if(scene==='bounds'){
      const p=element('p');p.append(jump('node/central-intervals','Verification record →'));$('text').append(p);
    }
    $('text').append(jump(next,lessons[profile.visuals[next].scene][1]+' →'));
    renderMath?.($('text'));
    draw();
  }
  return {show,identify(fn){identify=fn;if(scene)mark()},save:()=>({scene,state}),restore(s){if(scene&&s?.scene===scene){state=s.state;draw()}}};
}
