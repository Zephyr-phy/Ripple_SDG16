import React,{useState} from 'react';
import {ImageBackground,Pressable,Text,TextInput,View} from 'react-native';
import {router} from 'expo-router';
import {Button,Brand,Card,Screen,c,s} from '../src/ui';
import {causes,Cause} from '../src/data';
import {useApp} from '../src/state';

const causeDetails:Record<Cause,{icon:string;label:string;copy:string}>={
 Environment:{icon:'✿',label:'Climate & Nature',copy:'Greener places and a healthier planet.'},
 Community:{icon:'♣',label:'Stronger Communities',copy:'More connected neighbourhoods.'},
 Education:{icon:'✎',label:'Education & Youth',copy:'Learning and opportunity for everyone.'},
 Fairness:{icon:'⚖',label:'Fairer Society',copy:'Inclusion and a stronger local voice.'},
 Wellbeing:{icon:'♡',label:'Health & Wellbeing',copy:'Small steps toward healthier lives.'}
};
export default function Onboarding(){
 const {state,update}=useApp();const [step,setStep]=useState(0);
 if(step===0)return <ImageBackground source={require('../assets/onboarding-community.png')} resizeMode="cover" style={{flex:1,justifyContent:'space-between',backgroundColor:c.cream}} imageStyle={{opacity:.96}}>
  <View style={{paddingTop:78,paddingHorizontal:26,alignItems:'center'}}><Brand/><Text style={[s.title,{textAlign:'center',fontSize:41,lineHeight:47,marginTop:19}]}>Small actions create collective change.</Text><Text style={[s.subtitle,{textAlign:'center',maxWidth:330,marginTop:5}]}>Make a difference, little by little.</Text></View>
  <View style={{paddingHorizontal:24,paddingBottom:42}}><View style={{backgroundColor:'rgba(255,247,237,.93)',padding:15,borderRadius:25}}><Text style={[s.body,{textAlign:'center'}]}>Find simple actions that fit your week and the causes you care about.</Text><Button label="Get started  →" onPress={()=>setStep(1)}/><Button label="Explore as guest" secondary onPress={()=>setStep(1)}/><Text style={[s.notice,{textAlign:'center',marginTop:15,marginBottom:0}]}>A LOCAL DEMO · NO VERIFIED OPPORTUNITIES</Text></View></View>
 </ImageBackground>;
 return <Screen title={['','What do you care about?','How much time can you give?','A personal touch'][step]} subtitle={['','Choose the causes that matter most to you.','A few small actions can fit your week.','What should we call you?'][step]} notice={step!==3}>
  {step===1?<><View style={{flexDirection:'row',flexWrap:'wrap',gap:10,marginBottom:15}}>{causes.map(cause=>{const detail=causeDetails[cause];const selected=state.causes.includes(cause);return <Pressable key={cause} accessibilityRole="checkbox" accessibilityState={{checked:selected}} onPress={()=>update(current=>({...current,causes:selected?current.causes.filter(x=>x!==cause):[...current.causes,cause]}))} style={{width:'48%',minHeight:168,borderRadius:22,padding:15,backgroundColor:selected?'#ECF3E5':c.paper,borderWidth:selected?2:1,borderColor:selected?c.green:c.line,justifyContent:'space-between'}}><Text style={{fontSize:29,color:selected?c.green:c.terra}}>{detail.icon}</Text><Text style={[s.heading,{fontSize:20,lineHeight:23,marginBottom:2}]}>{detail.label}</Text><Text style={[s.meta,{lineHeight:17}]}>{detail.copy}</Text><Text style={{position:'absolute',right:13,top:11,color:c.green,fontSize:22}}>{selected?'●':'○'}</Text></Pressable>})}</View><Button label="Continue  →" onPress={()=>setStep(2)}/><Button label="Skip for now" secondary onPress={()=>{update(current=>({...current,causes:[]}));setStep(2)}}/></>
  :step===2?<><Card tint><Text style={s.heading}>Choose your weekly time</Text><Text style={s.body}>We’ll suggest actions that fit your time budget.</Text>{([5,10] as const).map(minutes=><Button key={minutes} label={`${state.budget===minutes?'✓  ':''}${minutes} minutes a week`} secondary onPress={()=>update(current=>({...current,budget:minutes}))}/>)}</Card><Button label="Continue  →" onPress={()=>setStep(3)}/><Button label="Back" secondary onPress={()=>setStep(1)}/></>
  :<Card><Text style={s.heading}>Your Ripple starts here</Text><Text style={s.body}>Use any name you like. Your choices stay on this device.</Text><TextInput accessibilityLabel="Nickname" placeholder="Your name" value={state.nickname} onChangeText={nickname=>update(current=>({...current,nickname}))} style={{borderWidth:1,borderColor:c.line,backgroundColor:c.paper,padding:15,fontSize:17,borderRadius:15,color:c.ink}}/><Text style={[s.meta,{marginTop:10}]}>Guest demo · no account or notifications.</Text><Button label="Start my Ripple  →" onPress={()=>{update(current=>({...current,nickname:current.nickname.trim()||'Friend',onboarded:true}));router.replace('/(tabs)')}}/><Button label="Back" secondary onPress={()=>setStep(2)}/></Card>}
 </Screen>;
}
