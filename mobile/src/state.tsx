import React,{createContext,useContext,useEffect,useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Cause,tasks} from './data';
type Activity={exploredAt?:string;reportedAt?:string;steps:number[]};
type State={version:1;onboarded:boolean;nickname:string;causes:Cause[];budget:5|10|20|30;saved:string[];activity:Record<string,Activity>;refresh:number};
const initial:State={version:1,onboarded:false,nickname:'Friend',causes:[],budget:10,saved:[],activity:{},refresh:0};
type Store={state:State;ready:boolean;update:(fn:(s:State)=>State)=>void;reset:()=>void;plan:typeof tasks};
const Context=createContext<Store|null>(null);
export function Provider({children}:{children:React.ReactNode}){const [state,setState]=useState<State>(initial);const [ready,setReady]=useState(false);useEffect(()=>{AsyncStorage.getItem('ripple-v1').then(v=>{if(v){const parsed=JSON.parse(v);if(parsed.version===1)setState({...initial,...parsed})}}).catch(()=>{}).finally(()=>setReady(true))},[]);useEffect(()=>{if(ready)AsyncStorage.setItem('ripple-v1',JSON.stringify(state)).catch(()=>{})},[state,ready]);const update=(fn:(s:State)=>State)=>setState(s=>fn(s));const reset=()=>setState(initial);const matching=tasks.filter(t=>!state.causes.length||state.causes.includes(t.cause));const candidates=matching.filter(t=>!state.activity[t.id]?.reportedAt).sort((a,b)=>a.minutes-b.minutes||a.id.localeCompare(b.id));const offset=candidates.length?state.refresh%candidates.length:0;const rotated=[...candidates.slice(offset),...candidates.slice(0,offset)];let sum=0;let count=0;const plan=rotated.filter(t=>{if(count>=3||sum+t.minutes>state.budget)return false;sum+=t.minutes;count++;return true});return <Context.Provider value={{state,ready,update,reset,plan}}>{children}</Context.Provider>}
export function useApp(){const c=useContext(Context);if(!c)throw Error('Provider missing');return c}
