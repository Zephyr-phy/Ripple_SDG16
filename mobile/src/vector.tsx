import React from 'react';
import Svg,{Circle,Path} from 'react-native-svg';
const c={forest:'#153F30',terra:'#C76B46',cream:'#FFF7ED',green:'#347A56'};

export function RippleMark({size=38}:{size?:number}){return <Svg width={size} height={size} viewBox="0 0 512 512" accessibilityLabel="Ripple community building, leaves and waves">
 <Path fill={c.forest} d="M244 77h8v69l-8 5z"/><Circle cx="248" cy="75" r="7" fill={c.forest}/><Path fill={c.terra} d="M259 86c42-22 51 20 96 8-18 29-48 25-96 13z"/>
 <Path fill={c.forest} d="M188 171l58-35 63 35-6 10H194zM203 178h94v43h-94z"/><Path fill={c.cream} d="M217 188a7 7 0 0 1 14 0v25h-14zm25 0a7 7 0 0 1 14 0v25h-14zm25 0a7 7 0 0 1 14 0v25h-14z"/>
 <Path fill={c.forest} d="M66 278l179-87 181 87-8 13c-107-27-232-26-345 0zM85 300c107-27 214-27 322 0l-11 17H96zM105 319h282v10H105zm7 10h27v115h-27zm224 0h27v115h-27zM177 444V365a69 69 0 0 1 138 0v79h-34v-79a35 35 0 0 0-70 0v79z"/>
 <Path fill="#7C947C" d="M398 371c-18-53 2-95 74-115-2 68-32 100-74 115zm23 34c25-60 66-73 110-59-23 49-58 68-110 59z"/><Path d="M393 412c24-62 53-98 89-125M410 416c30-29 61-47 96-54" fill="none" stroke={c.cream} strokeWidth="8"/>
 <Path fill={c.forest} d="M19 464c92-85 169-81 251-34 76 43 149 63 225 6-76 80-151 73-237 28-80-43-151-43-239 0z"/><Path fill="#7C947C" d="M54 476c93-53 163-37 236 3 60 32 121 40 185 15-58 39-123 42-190 13-81-36-149-55-231-31z"/>
 </Svg>}

export function NavIcon({name,color,size=25}:{name:'home'|'explore'|'impact'|'community'|'profile';color:string;size?:number}){const common={stroke:color,strokeWidth:2.1,strokeLinecap:'round' as const,strokeLinejoin:'round' as const,fill:'none'};return <Svg width={size} height={size} viewBox="0 0 28 28" accessibilityLabel={name}>
 {name==='home'&&<Path {...common} d="M3 12.3 14 3l11 9.3V25H8v-9h12v9M3 12.3V25h5"/>}
 {name==='explore'&&<><Circle cx="14" cy="14" r="11" {...common}/><Path {...common} d="m10 18 3-7 6-3-3 7z"/></>}
 {name==='impact'&&<><Path {...common} d="M5 24v-8m6 8V10m6 14V5m6 19V2"/><Path {...common} d="M3 25h22"/></>}
 {name==='community'&&<><Circle cx="14" cy="8" r="3.3" {...common}/><Circle cx="5" cy="12" r="2.5" {...common}/><Circle cx="23" cy="12" r="2.5" {...common}/><Path {...common} d="M7 24c0-6 2.4-9 7-9s7 3 7 9M2 24c0-4 1-6 4-7m20 7c0-4-1-6-4-7"/></>}
 {name==='profile'&&<><Circle cx="14" cy="8" r="4" {...common}/><Path {...common} d="M4 25c0-7 3.6-11 10-11s10 4 10 11z"/></>}
 </Svg>}

export function WaveDivider(){return <Svg width="100%" height={15} viewBox="0 0 390 15" preserveAspectRatio="none"><Path d="M0 8Q85-3 184 8T390 7" fill="none" stroke="#7C947C" strokeWidth="2" opacity=".55"/><Path d="M0 13Q85 2 184 13T390 12" fill="none" stroke={c.green} strokeWidth="1.5" opacity=".35"/></Svg>}
