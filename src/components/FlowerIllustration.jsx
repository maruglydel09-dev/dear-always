import React from 'react';

const leaf = <g fill="url(#leaf)" stroke="#61745f" strokeWidth="1.1">
  <path d="M95 250C63 232 43 236 31 250C52 270 77 268 95 250Z"/><path d="M96 219C123 194 148 198 161 211C145 234 118 237 96 219Z"/>
  <path d="M94 188C67 169 54 146 60 126C86 139 101 162 94 188Z"/><path d="M104 159C128 138 137 116 130 98C108 111 98 135 104 159Z"/>
</g>;
function Rose(){return <g>
  <path d="M96 278C93 235 102 194 97 148" className="stem"/>{leaf}
  <g stroke="#89534e" strokeWidth="1.2">
    <path d="M97 151C68 151 49 130 56 103C60 79 83 63 105 69C127 48 158 66 157 93C177 113 158 143 132 148C119 160 107 158 97 151Z" fill="url(#rose)"/>
    <path d="M98 145C74 132 70 108 84 88C99 69 125 74 139 91C153 111 137 137 118 145C110 149 103 148 98 145Z" fill="#d58e83"/>
    <path d="M99 137C85 124 88 103 103 91C119 79 137 94 133 112C130 126 114 140 99 137Z" fill="#b96963"/>
    <path d="M104 125C98 113 108 101 119 104C129 108 126 121 116 128" fill="none" stroke="#edb5a7" strokeWidth="2"/>
    <path d="M73 86C79 74 91 69 102 72M143 82C153 88 157 99 153 109M80 137C69 134 63 126 62 116" fill="none" stroke="#e6aaa0"/>
  </g>
  <g fill="none" stroke="#f0c2b5" strokeWidth="1" opacity=".75"><path d="M81 91Q71 113 91 132M121 78Q145 98 130 124M96 145Q112 151 127 137"/></g>
</g>}
function SweetPea(){return <g>
  <path d="M96 279C92 235 105 194 99 147C96 119 111 94 135 77" className="stem"/>{leaf}
  <g stroke="#8c6070" strokeWidth="1.2">
   <path d="M112 150C87 149 70 134 76 113C79 99 92 91 106 98C102 77 117 61 135 67C154 72 159 92 147 107C163 122 152 143 133 148Z" fill="#c9879b"/>
   <path d="M109 143C91 132 92 114 107 106C120 98 137 107 138 121C140 134 126 146 109 143Z" fill="#e5b1bc"/>
   <path d="M108 143C90 158 69 150 70 133C71 119 84 111 99 120Z" fill="#b9758b"/>
   <path d="M127 139C137 122 153 121 160 133C152 150 139 155 127 139Z" fill="#d99eac"/>
  </g>
  <path d="M112 111Q126 99 139 111M85 132Q94 122 104 127M123 143Q139 141 145 131" fill="none" stroke="#f4d0d2" strokeWidth="2"/>
 </g>}
function Cosmos(){return <g>
 <path d="M96 279C94 235 89 192 98 151" className="stem"/>{leaf}
 <g transform="translate(99 104)" stroke="#aa8d78" strokeWidth="1">
 {Array.from({length:12},(_,i)=><ellipse key={i} cx="0" cy="-34" rx="10.5" ry="28" fill={i%3===0?'#f3e5d2':'#e8d4bd'} transform={`rotate(${i*30})`}/>)}
 </g>
 <circle cx="99" cy="104" r="13" fill="#8f693e"/><circle cx="99" cy="104" r="9" fill="#bd9659"/>
 <g fill="#ead09b"><circle cx="94" cy="99" r="1.4"/><circle cx="103" cy="98" r="1.2"/><circle cx="106" cy="107" r="1.4"/><circle cx="96" cy="110" r="1.2"/></g>
 </g>}
function Anemone(){return <g>
 <path d="M96 279C94 235 101 193 96 150" className="stem"/>{leaf}
 <g transform="translate(96 105)" stroke="#a99685" strokeWidth="1.1">
 {Array.from({length:9},(_,i)=><ellipse key={i} cx="0" cy="-31" rx="12" ry="30" fill={i%2?'#f5eee4':'#e9dfd2'} transform={`rotate(${i*40})`}/>)}
 </g>
 <circle cx="96" cy="105" r="17" fill="#353a34"/><circle cx="96" cy="105" r="11" fill="#58594d"/>
 <g fill="#c7a96e">{Array.from({length:16},(_,i)=><circle key={i} cx={96+Math.cos(i*Math.PI/8)*13} cy={105+Math.sin(i*Math.PI/8)*13} r="1.5"/>)}</g>
 </g>}
export default function FlowerIllustration({species,className=''}) {
 const shape={'Garden Rose':<Rose/>,'Sweet Pea':<SweetPea/>,'Cosmos':<Cosmos/>,'Anemone':<Anemone/>}[species]||<Rose/>;
 return <svg className={`flower-illustration ${className}`} viewBox="0 0 190 290" role="img" aria-label={`${species} botanical illustration`} xmlns="http://www.w3.org/2000/svg">
 <defs>
 <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#b8c3a6"/><stop offset="1" stopColor="#71856d"/></linearGradient>
 <linearGradient id="rose" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e5a99a"/><stop offset=".55" stopColor="#c97870"/><stop offset="1" stopColor="#985a55"/></linearGradient>
 </defs>
 <style>{'.stem{fill:none;stroke:#71836e;stroke-width:2.2;stroke-linecap:round}.flower-illustration path{stroke-linejoin:round}'}</style>
 {shape}
 <g fill="none" stroke="#60765f" strokeWidth=".9" opacity=".8"><path d="M95 250Q67 250 43 246M96 219Q126 211 151 207M94 188Q78 160 62 126M104 159Q120 132 130 98"/></g>
 </svg>;
}