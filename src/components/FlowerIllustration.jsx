import React, { useId } from 'react';

const flowers = {
  'Garden Rose': {type:'rose', petal:'#e6a39a', shadow:'#a9535d', glow:'#f8d8ca', count:9},
  'Sweet Pea': {type:'sweetpea', petal:'#d99caf', shadow:'#9b617b', glow:'#f8dce1', count:5},
  'Cosmos': {type:'daisy', petal:'#f5e8d7', shadow:'#c28a71', glow:'#fffaf0', count:8},
  'Anemone': {type:'anemone', petal:'#eee4d8', shadow:'#383e3d', glow:'#fffaf2', count:8},
  'Peony': {type:'peony', petal:'#edb4bd', shadow:'#b66c7b', glow:'#fff0e9', count:10},
  'Tulip': {type:'tulip', petal:'#e8a17d', shadow:'#a95855', glow:'#f8d3b5', count:6},
  'Ranunculus': {type:'ranunculus', petal:'#edbd83', shadow:'#b87959', glow:'#fff0cf', count:12},
  'Dahlia': {type:'dahlia', petal:'#bd7480', shadow:'#713d50', glow:'#f2b9b2', count:14},
  'Hydrangea': {type:'hydrangea', petal:'#a7b5d0', shadow:'#687b9d', glow:'#e0dced', count:5},
  'Lavender': {type:'lavender', petal:'#a28ab9', shadow:'#69537f', glow:'#d9c8e6', count:5},
  "Baby's Breath": {type:'babysbreath', petal:'#f4e9dd', shadow:'#c7a995', glow:'#fffdf6', count:5},
  'Lily of the Valley': {type:'lilyvalley', petal:'#f3eddf', shadow:'#aaa58d', glow:'#fffdf5', count:6},
  'Marigold': {type:'marigold', petal:'#e8a33b', shadow:'#a95624', glow:'#ffdb7b', count:16},
  'Poppy': {type:'poppy', petal:'#df6b60', shadow:'#713e3c', glow:'#f8b7a3', count:5},
  'Iris': {type:'iris', petal:'#8586b7', shadow:'#4d4b7d', glow:'#c9c8e6', count:3},
  'Forget-me-not': {type:'forgetmenot', petal:'#8caed1', shadow:'#587caa', glow:'#d7e8f4', count:5},
  'Chamomile': {type:'daisy', petal:'#fff7e9', shadow:'#d2a04a', glow:'#fffefa', count:13},
  'Bluebell': {type:'bluebell', petal:'#9aa9d0', shadow:'#5e6c9a', glow:'#d7dced', count:7},
  'Stock': {type:'stock', petal:'#d5a0b1', shadow:'#99637c', glow:'#f2d8df', count:7},
  'Waxflower': {type:'waxflower', petal:'#e5b6b1', shadow:'#b47776', glow:'#fff0e9', count:5},
};

function Leaf({x,y,rotate=0,scale=1,leafId}) {
  return <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    <path d="M0 0C-22 -15 -28 -39 -7 -57C13 -45 20 -20 0 0Z" fill={`url(#${leafId})`} stroke="#647b61" strokeWidth="1"/>
    <path d="M0 0Q-3 -28 -7 -55M-4 -25L-17 -37M-2 -15L10 -30" fill="none" stroke="#82947a" strokeWidth=".8" opacity=".8"/>
    <path d="M-7 -53Q2 -42 2 -27" fill="none" stroke="#e1e2ce" strokeWidth="1" opacity=".65"/>
  </g>;
}

function Petal({d,fill,stroke,opacity=1}) {
  return <path d={d} fill={fill} stroke={stroke} strokeWidth="1" strokeLinejoin="round" opacity={opacity}/>;
}

function MainBloom({type,petal,shadow,glow,count,grad}) {
  const rose = type==='rose'||type==='ranunculus';
  const radial = (n, path, scale=1, fill=grad, offset=0) => Array.from({length:n},(_,i)=>
    <Petal key={i} d={path} fill={fill} stroke={shadow} opacity={.96} />
  );
  if(type==='tulip') return <g transform="translate(96 103)">
    <path d="M-30 5C-39 -28 -26 -56 -7 -49Q0 -44 0 -22Q5 -56 20 -49C39 -38 34 -10 27 5Q0 24 -30 5Z" fill={grad} stroke={shadow} strokeWidth="1.4"/>
    <path d="M-25 -4Q-17 -26 -9 -37M0 -12Q2 -31 1 -44M22 -4Q18 -25 13 -37" fill="none" stroke={glow} strokeWidth="2" opacity=".65"/>
    <path d="M-29 3Q0 18 28 3" fill="none" stroke={shadow} strokeWidth="1"/>
  </g>;
  if(type==='iris') return <g transform="translate(96 102)">
    <path d="M-8 3C-27 -31 -18 -61 0 -65C18 -61 27 -31 8 3Z" fill={grad} stroke={shadow} strokeWidth="1.2"/>
    <path d="M-5 5C-43 -20 -49 3 -31 23Q-15 34 0 10Q15 34 31 23C49 3 43 -20 5 5Z" fill={petal} stroke={shadow} strokeWidth="1.2"/>
    <path d="M-5 -47Q0 -24 0 2M-29 9Q-13 10 0 3Q13 10 29 9" fill="none" stroke={glow} strokeWidth="2" opacity=".75"/>
    <path d="M-10 9Q0 1 10 9L4 24H-4Z" fill="#e5bf78" opacity=".9"/>
  </g>;
  if(type==='poppy'||type==='anemone'||type==='sweetpea') {
    const p = type==='sweetpea'?'M0 -9C-27 -13 -35 -35 -17 -45C-4 -53 2 -33 0 -18C6 -49 31 -51 35 -31C38 -12 16 -5 0 -9Z':'M0 -9C-25 -19 -35 -42 -20 -52C-7 -60 0 -36 0 -18C2 -50 24 -60 34 -43C43 -26 19 -10 0 -9Z';
    return <g transform="translate(96 104)">
      {Array.from({length:count},(_,i)=><g key={i} transform={`rotate(${i*360/count})`}><Petal d={p} fill={grad} stroke={shadow}/><path d="M0 -13Q-4 -28 -12 -42" fill="none" stroke={glow} strokeWidth="1.3" opacity=".7"/></g>)}
      {type==='sweetpea'&&<path d="M-8 -5Q-22 8 -13 20Q-2 25 2 8Q11 25 23 16Q27 3 8 -7Z" fill={glow} stroke={shadow} strokeWidth="1"/>}
      <circle r={type==='anemone'?15: type==='poppy'?9:6} fill={shadow}/>
      {Array.from({length:36},(_,i)=><circle key={i} cx={Math.cos(i*Math.PI/18)*10} cy={Math.sin(i*Math.PI/18)*10} r="1.15" fill={i%2?glow:'#d8b16f'}/>)}
    </g>;
  }
  const shape = type==='dahlia'?'M0 -13L-7 -51Q0 -60 7 -51Z':
    type==='marigold'?'M0 -12C-12 -25 -11 -43 0 -51C11 -43 12 -25 0 -12Z':
    type==='peony'?'M0 -12C-21 -19 -25 -45 -10 -52C3 -57 8 -37 0 -12Z':
    type==='daisy'?'M0 -12C-8 -24 -9 -44 0 -53C9 -44 8 -24 0 -12Z':
    'M0 -12C-17 -25 -17 -46 0 -53C17 -46 17 -25 0 -12Z';
  const layers=type==='rose'?4:type==='ranunculus'?5:type==='peony'?3:type==='dahlia'?2:1;
  return <g transform="translate(96 104)">
    {Array.from({length:layers},(_,layer)=>{
      const n=type==='dahlia'?count:type==='marigold'?count:type==='peony'?count-layer*2:rose?count-layer*2:count;
      return <g key={layer} transform={`scale(${1-layer*.17}) rotate(${layer%2?180/n:0})`}>
        {Array.from({length:n},(_,i)=><g key={i} transform={`rotate(${i*360/n})`}>
          <Petal d={shape} fill={layer%2===0?grad:petal} stroke={shadow} opacity={.96}/>
          <path d="M0 -17Q-2 -30 0 -45" stroke={glow} strokeWidth="1.1" fill="none" opacity=".72"/>
        </g>)}
      </g>;
    })}
    <circle r={type==='anemone'?15: type==='daisy'?8:rose?8:6} fill={type==='daisy'?shadow:shadow}/>
    {Array.from({length:type==='daisy'?20:28},(_,i)=><circle key={i} cx={Math.cos(i*Math.PI/14)*5} cy={Math.sin(i*Math.PI/14)*5} r="1" fill={glow}/>)}
  </g>;
}

function SprayBloom({type,petal,shadow,glow,grad}) {
  const cluster = type==='hydrangea'||type==='stock';
  const tiny = type==='forgetmenot'||type==='waxflower'||type==='babysbreath';
  const total=type==='hydrangea'?13:type==='stock'?18:type==='lavender'?20:type==='lilyvalley'?7:type==='bluebell'?8:tiny?12:10;
  return <g>{Array.from({length:total},(_,i)=>{
    const x=type==='lavender'?91+(i%3-1)*8:type==='lilyvalley'?73+(i%4)*12:type==='bluebell'?72+(i%4)*13:cluster?52+(i%5)*19:48+(i%6)*19;
    const y=type==='lavender'?45+i*8:type==='lilyvalley'?80+Math.floor(i/4)*34:type==='bluebell'?76+Math.floor(i/4)*39:cluster?73+Math.floor(i/5)*18:72+Math.floor(i/6)*34;
    const r=type==='babysbreath'?3.2:type==='waxflower'?4.5:tiny?5:cluster?7:6;
    return <g key={i} transform={`translate(${x} ${y}) rotate(${(i%5-2)*13})`}>
      {type==='lilyvalley'||type==='bluebell'?<path d={`M-${r} -${r}Q-${r*1.8} ${r} 0 ${r*1.5}Q${r*1.8} ${r} ${r} -${r}Q0 -${r*1.8} -${r} -${r}Z`} fill={grad} stroke={shadow} strokeWidth=".8"/>:
      Array.from({length:tiny?5:4},(_,j)=><ellipse key={j} cx="0" cy={-r*.65} rx={r*.55} ry={r} transform={`rotate(${j*(tiny?72:90)})`} fill={grad} stroke={shadow} strokeWidth=".55"/>)}
      <circle r={tiny?1.3:2.1} fill={type==='forgetmenot'?'#e6c76f':glow}/>
      {type==='hydrangea'&&<path d={`M-${r} 0L${r} 0M0 -${r}L0 ${r}`} stroke={glow} strokeWidth=".6" opacity=".7"/>}
    </g>;
  })}</g>;
}

export default function FlowerIllustration({species,className=''}) {
  const id=useId().replace(/:/g,'');
  const f=flowers[species]||flowers['Garden Rose'];
  const grad=`url(#petal-${id})`;
  const spray=['hydrangea','stock','lavender','babysbreath','lilyvalley','bluebell','forgetmenot','waxflower'].includes(f.type);
  return <svg className={`flower-illustration ${className}`} viewBox="0 0 190 290" role="img" aria-label={`${species}, botanical flower illustration`} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id={`petal-${id}`} cx="38%" cy="27%" r="78%"><stop stopColor={f.glow}/><stop offset=".48" stopColor={f.petal}/><stop offset="1" stopColor={f.shadow}/></radialGradient>
      <linearGradient id={`leafFill-${id}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d4d9bd"/><stop offset=".48" stopColor="#93a486"/><stop offset="1" stopColor="#60775f"/></linearGradient>
      <filter id={`soft-${id}`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation=".45"/></filter>
      <filter id={`watercolor-${id}`} x="-18%" y="-18%" width="136%" height="136%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".028 .045" numOctaves="3" seed="7" result="paperGrain"/>
        <feDisplacementMap in="SourceGraphic" in2="paperGrain" scale="1.25" xChannelSelector="R" yChannelSelector="G" result="softEdges"/>
        <feGaussianBlur in="softEdges" stdDeviation=".22" result="softWash"/>
        <feBlend in="softWash" in2="SourceGraphic" mode="multiply"/>
      </filter>
      <radialGradient id={`wash-${id}`} cx="50%" cy="45%" r="55%">
        <stop stopColor={f.glow} stopOpacity=".24"/>
        <stop offset=".72" stopColor={f.petal} stopOpacity=".08"/>
        <stop offset="1" stopColor={f.petal} stopOpacity="0"/>
      </radialGradient>
    </defs>
    <ellipse cx="96" cy="116" rx="79" ry="91" fill={`url(#wash-${id})`} opacity=".8"/>
    <g filter={`url(#watercolor-${id})`}>
    <path d="M96 280C91 232 103 183 96 133C92 104 94 88 96 73" fill="none" stroke="#657d62" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M95 263Q79 250 66 229M98 235Q119 218 132 198M95 202Q75 185 67 162" fill="none" stroke="#839277" strokeWidth="1.2"/>
    <Leaf x={94} y={251} rotate={-54} scale={.82} leafId={`leafFill-${id}`}/><Leaf x={98} y={224} rotate={48} scale={.78} leafId={`leafFill-${id}`}/><Leaf x={94} y={190} rotate={-42} scale={.67} leafId={`leafFill-${id}`}/>
    <path d="M95 280Q96 245 96 220" stroke="#b6c0a0" strokeWidth=".7" fill="none" opacity=".8"/>
    {spray?<SprayBloom type={f.type} petal={f.petal} shadow={f.shadow} glow={f.glow} grad={grad}/>:<MainBloom type={f.type} petal={f.petal} shadow={f.shadow} glow={f.glow} count={f.count} grad={grad}/>}
    <g fill="none" stroke={f.glow} strokeWidth=".8" opacity=".7"><path d="M76 84Q89 94 92 111M115 79Q125 93 119 109M65 111Q78 117 85 116"/></g>
    <path d="M94 280Q98 284 104 281" stroke="#71836a" strokeWidth="1.2" fill="none"/>
    </g>
    <g opacity=".16" fill="none" stroke={f.glow} strokeWidth="1.1" strokeLinecap="round">
      <path d="M48 143Q62 127 74 132M118 58Q133 70 137 86M53 208Q63 196 76 199"/>
    </g>
  </svg>;
}
