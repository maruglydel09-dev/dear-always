import React, { useId } from 'react';

const botanical = {
  'Garden Rose': ['rose', '#e9a99b', '#b85f62', '#f6d5c8', 34, 9],
  'Sweet Pea': ['ruffle', '#e8b0c0', '#a96683', '#f8dce0', 5, 12],
  'Cosmos': ['daisy', '#f3e5d2', '#c58b65', '#fff8e9', 8, 12],
  'Anemone': ['anemone', '#f1e8dc', '#3e4140', '#fffaf1', 8, 11],
  'Peony': ['ruffle', '#f3c1c4', '#c8797c', '#fff0e8', 7, 17],
  'Tulip': ['cup', '#e9a477', '#9f5e54', '#f8d3aa', 6, 14],
  'Ranunculus': ['rose', '#f1c17e', '#bd795f', '#fff0c9', 28, 8],
  'Dahlia': ['point', '#c77b83', '#753f51', '#f0b4ad', 16, 8],
  'Hydrangea': ['cluster', '#a9b6d2', '#697d9f', '#e0d8ec', 5, 5],
  'Lavender': ['spike', '#a78bbd', '#78618f', '#d8c8e5', 5, 5],
  "Baby's Breath": ['spray', '#f5eadd', '#c4a28d', '#fffaf0', 5, 4],
  'Lily of the Valley': ['bell', '#f4eee0', '#a9a58a', '#fffdf5', 6, 8],
  'Marigold': ['ruffle', '#e9a63d', '#a95b25', '#ffda7a', 20, 8],
  'Poppy': ['cup', '#e56d61', '#553d37', '#f6b0a0', 4, 18],
  'Iris': ['iris', '#8988bc', '#514f85', '#c5c6e5', 3, 17],
  'Forget-me-not': ['tiny', '#8eafd0', '#e4c76e', '#d5e6f3', 5, 5],
  'Chamomile': ['daisy', '#fff7e9', '#d8a94f', '#fffdf5', 13, 5],
  'Bluebell': ['bell', '#9ba9d1', '#626f9c', '#d2d8ec', 7, 9],
  'Stock': ['cluster', '#d8a4b4', '#a66c84', '#f0d4da', 7, 6],
  'Waxflower': ['tiny', '#e8b9b5', '#b77e78', '#fff0e8', 5, 5],
};
const leaves = <g fill="url(#leaf)" stroke="#61745f" strokeWidth=".9">
  <path d="M94 245C58 218 39 226 28 242C49 263 76 263 94 245Z"/><path d="M97 216C127 188 150 194 164 207C147 231 119 235 97 216Z"/>
  <path d="M95 183C66 160 57 140 62 120C87 137 103 159 95 183Z"/><path d="M104 154C130 130 137 108 129 91C107 108 98 132 104 154Z"/>
</g>;
function Bloom({kind,base,deep,light,count,width}) {
  if(kind==='cluster'||kind==='spray'||kind==='spike'||kind==='tiny'||kind==='bell') {
    const total=kind==='cluster'?15:kind==='spray'?18:kind==='spike'?22:kind==='tiny'?12:8;
    return <g>{Array.from({length:total},(_,i)=>{
      const x=kind==='cluster'?68+(i%5)*14:kind==='spray'?48+(i%6)*18:kind==='spike'?86+(i%3)*8:kind==='bell'?65+(i%4)*18:58+(i%4)*22;
      const y=kind==='cluster'?85+Math.floor(i/5)*14:kind==='spray'?75+Math.floor(i/6)*28:kind==='spike'?52+i*7:kind==='bell'?85+Math.floor(i/4)*33:85+Math.floor(i/4)*34;
      return <g key={i} transform={`translate(${x} ${y}) rotate(${(i%5-2)*12})`}>
        {kind==='bell'?<path d="M-5 -9Q-7 1 -10 5Q0 12 10 5Q7 1 5 -9Q0 -13 -5 -9Z" fill={base} stroke={deep} strokeWidth=".8"/>:
        kind==='tiny'?<g>{Array.from({length:5},(_,j)=><ellipse key={j} cx="0" cy="-4" rx="2.6" ry="4" fill={base} stroke={deep} strokeWidth=".35" transform={`rotate(${j*72})`}/>)}</g>:
        kind==='spike'?<ellipse cx="0" cy="0" rx="4" ry="7" fill={base} stroke={deep} strokeWidth=".5"/>:
        <g>{Array.from({length:5},(_,j)=><ellipse key={j} cx="0" cy="-4.5" rx="3.4" ry="5" fill={base} stroke={deep} strokeWidth=".45" transform={`rotate(${j*72})`}/>)}</g>}
        <circle r={kind==='tiny'?1.1:2.1} fill={light}/>
      </g>;
    })}</g>;
  }
  const petal = kind==='point'?'M0 -13Q-7 -32 0 -48Q7 -32 0 -13Z':kind==='iris'?'M0 -12Q-18 -48 0 -58Q18 -48 0 -12Z':kind==='cup'?'M-10 -9Q-22 -42 -9 -48Q0 -52 0 -22Q0 -52 9 -48Q22 -42 10 -9Q0 1 -10 -9Z':'M0 -12C-18 -28 -18 -49 0 -53C18 -49 18 -28 0 -12Z';
  const layers=kind==='rose'?3:kind==='ruffle'?2:1;
  return <g transform="translate(96 105)">
    {Array.from({length:layers},(_,layer)=><g key={layer} transform={`scale(${1-layer*.19})`}>
      {Array.from({length:count},(_,i)=><path key={i} d={petal} transform={`rotate(${i*360/count+(layer%2?180/count:0)})`} fill={layer===0?base:layer===1?light:deep} stroke={deep} strokeWidth=".8" opacity={layer===0?.92:.88}/>)}
    </g>)}
    {kind==='iris'&&<g fill={light} stroke={deep} strokeWidth=".8"><path d="M-4 -10Q-23 4 -34 18Q-12 19 0 2Q12 19 34 18Q23 4 4 -10Z"/></g>}
    <circle r={kind==='anemone'?16:kind==='poppy'?11:kind==='daisy'?8:kind==='cup'?5:7} fill={deep}/>
    {Array.from({length:24},(_,i)=><circle key={i} cx={Math.cos(i*Math.PI/12)*5} cy={Math.sin(i*Math.PI/12)*5} r="1" fill={light}/>)}
  </g>;
}
export default function FlowerIllustration({species,className=''}) {
  const uid=useId().replace(/:/g,'');
  const [kind,base,deep,light,count,width]=botanical[species]||botanical['Garden Rose'];
  return <svg className={`flower-illustration ${className}`} viewBox="0 0 190 290" role="img" aria-label={`${species} detailed botanical flower illustration`} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id={`leaf-${uid}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#c5cfb4"/><stop offset=".55" stopColor="#91a182"/><stop offset="1" stopColor="#61785f"/></linearGradient>
      <radialGradient id={`petal-${uid}`}><stop stopColor={light}/><stop offset=".65" stopColor={base}/><stop offset="1" stopColor={deep}/></radialGradient>
    </defs>
    <g style={{'--leaf-gradient':`url(#leaf-${uid})`}}>
      <path d="M96 280C93 232 103 188 96 146" fill="none" stroke="#71836e" strokeWidth="2.4" strokeLinecap="round"/>
      {leaves}
      <path d="M95 251Q66 249 29 242M97 216Q128 210 161 207M95 183Q76 154 62 120M104 154Q120 126 129 91" fill="none" stroke="#60765f" strokeWidth=".8" opacity=".8"/>
      <Bloom kind={kind} base={base} deep={deep} light={light} count={count} width={width}/>
      <g fill="none" stroke={light} strokeWidth=".8" opacity=".8"><path d="M80 76Q91 92 94 110M112 66Q124 87 116 104M69 112Q80 119 89 119"/></g>
    </g>
  </svg>;
}