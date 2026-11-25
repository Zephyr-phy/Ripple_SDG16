import React,{useState} from 'react';
import {Alert,Image,Pressable,Text,TextInput,View} from 'react-native';
import {router} from 'expo-router';
import {Button,Card,Screen,c,s} from '../../src/ui';
import {causes} from '../../src/data';
import {useApp} from '../../src/state';

function ProfileRow({icon,title,detail,onPress}:{icon:string;title:string;detail:string;onPress:()=>void}){return <Pressable accessibilityRole="button" onPress={onPress} style={{flexDirection:'row',alignItems:'center',gap:14,backgroundColor:c.paper,borderColor:c.line,borderWidth:1,borderRadius:20,padding:15,marginBottom:10}}><View style={{width:46,height:46,borderRadius:14,backgroundColor:'#EDF2E5',alignItems:'center',justifyContent:'center'}}><Text style={{fontSize:25,color:c.green}}>{icon}</Text></View><View style={{flex:1}}><Text style={[s.heading,{fontSize:20,marginBottom:1}]}>{title}</Text><Text style={s.meta}>{detail}</Text></View><Text style={{color:c.green,fontSize:27}}>→</Text></Pressable>}
export default function You(){
 const {state,update,reset}=useApp();const [editing,setEditing]=useState(false);const [panel,setPanel]=useState<'causes'|'settings'|null>(null);
 const completed=Object.values(state.activity).filter(item=>item.reportedAt).length;
 return <Screen title="Your profile" subtitle="Your interests and the small actions you've recorded.">
  <Card><View style={{flexDirection:'row',alignItems:'center',gap:13}}><View style={{width:66,height:66,borderRadius:33,backgroundColor:'#EAF0DF',alignItems:'center',justifyContent:'center'}}><Text style={{fontSize:31,color:c.green}}>✿</Text></View><View style={{flex:1}}><Text style={s.heading}>{state.nickname}</Text><Text style={s.meta}>Guest demo · stored on this device</Text></View><Pressable accessibilityRole="button" accessibilityLabel="Edit name" onPress={()=>setEditing(!editing)}><Text style={{color:c.green,fontWeight:'700'}}>✎ Edit</Text></Pressable></View>
   {editing&&<TextInput accessibilityLabel="Nickname" value={state.nickname} onChangeText={nickname=>update(current=>({...current,nickname}))} style={{borderWidth:1,borderColor:c.line,padding:13,borderRadius:13,marginTop:15,color:c.ink}}/>}
   <View style={{flexDirection:'row',backgroundColor:'#EDF2E5',borderRadius:18,padding:12,marginTop:17}}><View style={{flex:1,alignItems:'center'}}><Text style={[s.heading,{fontSize:24,marginBottom:0}]}>{completed}</Text><Text style={s.meta}>actions recorded</Text></View><View style={{flex:1,alignItems:'center'}}><Text style={[s.heading,{fontSize:24,marginBottom:0}]}>{state.causes.length}</Text><Text style={s.meta}>causes selected</Text></View><View style={{flex:1,alignItems:'center'}}><Text style={[s.heading,{fontSize:24,marginBottom:0}]}>{state.budget}</Text><Text style={s.meta}>weekly minutes</Text></View></View>
  </Card>
  <ProfileRow icon="♡" title="Saved actions" detail={`${state.saved.length} saved locally`} onPress={()=>router.push('/saved')}/>
  <ProfileRow icon="✓" title="My activity" detail={`${completed} self-reported actions`} onPress={()=>router.push('/activity')}/>
  <ProfileRow icon="✿" title="Causes & time" detail="Your focus and weekly budget" onPress={()=>setPanel(panel==='causes'?null:'causes')}/>
  <ProfileRow icon="⚙" title="Settings" detail="Privacy and demo controls" onPress={()=>setPanel(panel==='settings'?null:'settings')}/>
  {panel==='causes'&&<Card><Text style={s.heading}>Causes I care about</Text>{causes.map(cause=><Button key={cause} label={`${state.causes.includes(cause)?'✓  ':''}${cause}`} secondary onPress={()=>update(current=>({...current,causes:current.causes.includes(cause)?current.causes.filter(item=>item!==cause):[...current.causes,cause]}))}/>)}
   <Text style={[s.heading,{marginTop:19}]}>Weekly time</Text><View style={{flexDirection:'row',flexWrap:'wrap',gap:8}}>{([5,10,20,30] as const).map(minutes=><View key={minutes} style={{width:'47%'}}><Button label={`${state.budget===minutes?'✓  ':''}${minutes===30?'30+':minutes} min`} compact secondary onPress={()=>update(current=>({...current,budget:minutes}))}/></View>)}</View></Card>}
  {panel==='settings'&&<Card><Text style={s.heading}>About & privacy</Text><Text style={s.body}>Ripple is a student concept. Your nickname, interests, saved actions and self-reported activity stay on this device. There is no cloud account or cross-device sync.</Text><Button label="Replay onboarding" secondary onPress={()=>{update(current=>({...current,onboarded:false}));router.replace('/onboarding')}}/><Button label="Reset demo data" secondary onPress={()=>Alert.alert('Reset demo data?','This clears local preferences and activity.',[{text:'Cancel'},{text:'Reset',style:'destructive',onPress:()=>{reset();router.replace('/onboarding')}}])}/></Card>}
  <Image source={require('../../assets/action-community.png')} resizeMode="cover" style={{height:150,width:'100%',borderRadius:20,marginTop:15}}/>
 </Screen>
}
