import React from 'react';
const palette = ['#a95f58', '#b77c83', '#d6b38a', '#7c8b70'];

function Rose() { return <g>
  <path d="M91 263C91 217 84 184 94 148" stroke="#71836e" strokeWidth="2" fill="none"/><path d="M91 226C63 202 45 206 35 214C48 238 68 241 91 226Z" fill="#9ba98c" stroke="#687d67"/><path d="M92 199C116 176 137 180 150 188C136 211 113 216 92 199Z" fill="#aab59a" stroke="#687d67"/>
  <path d="M93 146C64 132 57 105 75 83C82 57 115 49 137 69C162 86 154 120 132 137C120 150 105 153 93 146Z" fill="#b96e65" stroke="#85534d" strokeWidth="1.6"/>
  <path d="M95 137C73 127 72 105 87 88C98 71 124 70 137 88C150 105 136 129 118 138C108 143 100 142 95 137Z" fill="#d08a7d" stroke="#925d56" strokeWidth="1.2"/>
  <path d="M98 129C85 118 91 99 104 91C119 82 134 96 130 111C127 123 112 135 98 129Z" fill="#a95d57" stroke="#814b47" strokeWidth="1.2"/>
  <path d="M104 117C98 108 106 98 115 100C123 102 123 113 115 119" stroke="#e5b0a1" strokeWidth="1.3" fill="none"/>
  <path d="M76 88C66 68 78 54 94 54M135 72C151 61 165 72 161 88M76 128C59 137 59 151 70 160" stroke="#dba096" strokeWidth="1.2" fill="none"/>
</g>; }
function SweetPea() { return <g>
  <path d="M91 266C88 219 99 177 93 132C91 108 103 84 125 65" stroke="#71836e" strokeWidth="2" fill="none"/><path d="M92 227C63 204 46 212 37 222C53 243 75 242 92 227Z" fill="#9ba98c" stroke="#687d67"/><path d="M95 192C119 169 139 176 151 186C136 206 113 211 95 192Z" fill="#aab59a" stroke="#687d67"/>
  <path d="M111 129C88 113 83 88 101 72C117 56 145 63 151 83C156 103 137 125 111 129Z" fill="#b77c91" stroke="#865d6d" strokeWidth="1.5"/><path d="M112 124C101 107 105 88 120 79C137 69 150 85 143 102C138 115 126 123 112 124Z" fill="#d9a4b1" stroke="#986f7d"/><path d="M112 124C91 135 72 124 75 107C78 91 93 84 106 94C116 102 119 113 112 124Z" fill="#c68a9b" stroke="#986f7d"/>
  <path d="M105 98C95 82 96 64 110 54M145 87C163 82 169 95 160 108" stroke="#a87887" fill="none" strokeWidth="1.3"/>
</g>; }
function Cosmos() { return <g>
  <path d="M91 270C94 223 83 179 97 136" stroke="#71836e" strokeWidth="2" fill="none"/><path d="M91 230C67 209 49 211 36 222C50 242 73 246 91 230Z" fill="#9ba98c" stroke="#687d67"/><path d="M95 191C119 172 138 178 150 189C135 209 112 211 95 191Z" fill="#aab59a" stroke="#687d67"/>
  <g fill="#e8d6bb" stroke="#9d886b" strokeWidth="1.3"><ellipse cx="98" cy="82" rx="12" ry="34"/><ellipse cx="98" cy="82" rx="12" ry="34" transform="rotate(45 98 82)"/><ellipse cx="98" cy="82" rx="12" ry="34" transform="rotate(90 98 82)"/><ellipse cx="98" cy="82" rx="12" ry="34" transform="rotate(135 98 82)"/></g><circle cx="98" cy="82" r="13" fill="#b98c4e" stroke="#8e6c3f" strokeWidth="1.5"/><circle cx="94" cy="78" r="2" fill="#e7c991"/><circle cx="103" cy="85" r="2" fill="#e7c991"/><path d="M98 48C104 38 112 34 122 34M129 116C140 121 145 129 145 139" stroke="#a78b67" strokeWidth="1.1" fill="none"/>
</g>; }
function Anemone() { return <g>
  <path d="M92 269C90 224 96 182 93 139" stroke="#71836e" strokeWidth="2" fill="none"/><path d="M92 231C65 210 47 214 36 225C53 244 74 245 92 231Z" fill="#9ba98c" stroke="#687d67"/><path d="M94 195C119 175 140 180 151 191C135 211 112 214 94 195Z" fill="#aab59a" stroke="#687d67"/>
  <g fill="#eee4d8" stroke="#9e8c7c" strokeWidth="1.4"><ellipse cx="95" cy="89" rx="13" ry="38"/><ellipse cx="95" cy="89" rx="13" ry="38" transform="rotate(45 95 89)"/><ellipse cx="95" cy="89" rx="13" ry="38" transform="rotate(90 95 89)"/><ellipse cx="95" cy="89" rx="13" ry="38" transform="rotate(135 95 89)"/></g><circle cx="95" cy="89" r="16" fill="#4d4b46"/><circle cx="95" cy="89" r="10" fill="#777064"/><g fill="#d2b77e"><circle cx="95" cy="75" r="1.5"/><circle cx="106" cy="83" r="1.5"/><circle cx="104" cy="98" r="1.5"/><circle cx="86" cy="99" r="1.5"/><circle cx="84" cy="82" r="1.5"/></g><path d="M95 50C106 41 119 42 126 49M59 91C49 87 43 78 45 68" stroke="#b7a28c" fill="none" strokeWidth="1.2"/>
</g>; }
export default function FlowerIllustration({ species, className = '' }) {
  const shapes = { 'Garden Rose': <Rose/>, 'Sweet Pea': <SweetPea/>, 'Cosmos': <Cosmos/>, 'Anemone': <Anemone/> };
  return <svg className={`flower-illustration ${className}`} viewBox="0 0 190 290" role="img" aria-label={`${species} botanical illustration`} xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id={`stem-${species.replace(/\\s/g,'')}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a6b397"/><stop offset="1" stopColor="#607b64"/></linearGradient></defs>{shapes[species] || <Rose/>}</svg>;
}
