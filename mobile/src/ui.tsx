import React from 'react';
import {Image,ImageBackground,Pressable,ScrollView,StyleSheet,Text,View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {router} from 'expo-router';
import {Task} from './data';
import {useApp} from './state';
import {RippleMark,WaveDivider} from './vector';

export const c={cream:'#FFF7ED',forest:'#153F30',green:'#347A56',sage:'#DDE9D5',terra:'#C76B46',ink:'#263C38',muted:'#60706B',paper:'#FFFCF7',line:'#E7D9CA'};
const art={
 planting:require('../assets/action-planting.png'),
 community:require('../assets/action-community.png'),
 civic:require('../assets/action-civic.png')
};
export function artForTask(id:string){if(id==='plant')return art.planting;if(['community','organise','clean'].includes(id))return art.community;if(['park','feedback'].includes(id))return art.civic;return undefined}
export function artForCause(cause:Task['cause']){if(cause==='Environment')return art.planting;if(cause==='Community')return art.community;if(cause==='Fairness')return art.civic;return undefined}

export function Brand(){return <View style={s.brand}><RippleMark size={43}/><Text style={[s.brandName,{marginLeft:3}]}>Ripple</Text></View>}
export function Screen({children,title,subtitle,back=false,notice=true,scroll=true}:{children:React.ReactNode;title?:string;subtitle?:string;back?:boolean;notice?:boolean;scroll?:boolean}){
 const insets=useSafeAreaInsets();
 const content=<View style={[s.container,!scroll&&{flex:1,paddingHorizontal:18,paddingTop:insets.top+4,paddingBottom:back?insets.bottom+12:8}]}>
   <View style={[s.topline,!scroll&&{minHeight:41}]}>{back&&<Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={()=>router.back()}><Text style={[s.back,!scroll&&{fontSize:32,lineHeight:38}]}>‹</Text></Pressable>}<Brand/></View>
   <ImageBackground source={require('../assets/header-landscape.png')} resizeMode="cover" style={[s.landscape,!scroll&&{height:43,marginBottom:2}]}/><WaveDivider/>
   {title&&<Text style={[s.title,!scroll&&{fontSize:29,lineHeight:34,marginBottom:3}]}>{title}</Text>}{subtitle&&<Text style={[s.subtitle,!scroll&&{fontSize:13,lineHeight:18,marginBottom:8}]}>{subtitle}</Text>}
   {notice&&<Text style={[s.notice,!scroll&&{fontSize:9,marginBottom:10}]}>DEMO ACTIONS · OUTCOMES NOT VERIFIED</Text>}{children}
  </View>;
 return scroll?<ScrollView style={s.screen} contentContainerStyle={{paddingTop:insets.top+14,paddingBottom:insets.bottom+95,paddingHorizontal:20,alignItems:'center'}}>{content}</ScrollView>:<View style={[s.screen,{flex:1}]}>{content}</View>;
}
export function Button({label,onPress,secondary=false,compact=false}:{label:string;onPress:()=>void;secondary?:boolean;compact?:boolean}){
 return <Pressable accessibilityRole="button" onPress={onPress} style={({pressed})=>[s.button,secondary&&s.secondary,compact&&s.compactButton,pressed&&{opacity:.75}]}><Text style={[s.buttonText,secondary&&s.secondaryText,compact&&{fontSize:14}]}>{label}</Text></Pressable>
}
export function Card({children,tint=false}:{children:React.ReactNode;tint?:boolean}){return <View style={[s.card,tint&&s.tintedCard]}>{children}</View>}
export function ActionRow({task}:{task:Task}){const art=artForTask(task.id);return <Pressable accessibilityRole="button" onPress={()=>router.push(`/tasks/${task.id}`)} style={s.actionPreview}>{art?<Image source={art} style={s.previewArt}/>:<View style={[s.previewArt,{backgroundColor:c.sage,alignItems:'center',justifyContent:'center'}]}><Text style={{fontSize:24,color:c.green}}>✿</Text></View>}<View style={{flex:1}}><Text style={s.eyebrow}>{task.cause.toUpperCase()} · {task.minutes} MIN</Text><Text numberOfLines={2} style={s.previewTitle}>{task.title}</Text></View><Text style={{fontSize:24,color:c.green}}>›</Text></Pressable>}
const causeIcon:Record<Task['cause'],string>={Environment:'✿',Community:'♣',Education:'✎',Fairness:'⚖',Wellbeing:'♡'};
export function TaskCard({task,featured=false}:{task:Task;featured?:boolean}){
 const {state,update}=useApp();const a=state.activity[task.id];const saved=state.saved.includes(task.id);
 const source=artForTask(task.id);
 return <Card>{featured&&source&&<Image source={source} resizeMode="cover" accessibilityLabel="Illustration of a sample community action" style={s.featuredArt}/>}
 <View style={s.taskRow}>{!featured&&<View style={s.taskIcon}><Text style={s.taskIconText}>{causeIcon[task.cause]}</Text></View>}<View style={{flex:1}}><Text style={s.eyebrow}>{task.cause.toUpperCase()} · SAMPLE</Text><Text style={s.taskTitle}>{task.title}</Text><Text style={s.body}>{task.description}</Text></View></View>
 <View style={s.metaRow}><Text style={s.meta}>◷  {task.minutes} min · {task.mode}</Text><Text style={s.meta}>{a?.reportedAt?'Self-reported':a?.exploredAt?'Explored':'Ready to explore'}</Text></View>
 <View style={s.actionRow}><View style={{flex:1}}><Button label="View action  →" compact onPress={()=>router.push(`/tasks/${task.id}`)}/></View><Pressable accessibilityRole="button" accessibilityLabel={saved?'Remove saved action':'Save action'} onPress={()=>update(current=>({...current,saved:saved?current.saved.filter(id=>id!==task.id):[...current.saved,task.id]}))} style={s.saveButton}><Text style={s.saveText}>{saved?'♥':'♡'}</Text></Pressable></View></Card>
}
export const s=StyleSheet.create({
 screen:{backgroundColor:c.cream},container:{width:'100%',maxWidth:850},
 topline:{minHeight:55,flexDirection:'row',alignItems:'center'},back:{fontSize:42,lineHeight:48,color:c.forest,marginRight:12},
 brand:{flexDirection:'row',alignItems:'center'},waves:{fontSize:37,lineHeight:40,color:c.green,marginRight:5},brandName:{fontFamily:'Georgia',fontSize:31,fontWeight:'700',fontStyle:'italic',color:c.forest},
 landscape:{height:76,overflow:'hidden',marginHorizontal:-20,marginBottom:12},
 title:{fontFamily:'Georgia',fontSize:37,lineHeight:43,fontWeight:'700',color:c.forest,marginBottom:7},subtitle:{fontSize:16,lineHeight:23,color:c.muted,marginBottom:16},
 heading:{fontFamily:'Georgia',fontSize:25,lineHeight:31,fontWeight:'700',color:c.forest,marginBottom:9},body:{fontSize:15,lineHeight:22,color:c.ink,marginBottom:10},
 meta:{fontSize:12,color:c.muted},eyebrow:{fontSize:11,fontWeight:'800',letterSpacing:1.4,color:c.terra,marginBottom:5},notice:{fontSize:10,letterSpacing:.9,fontWeight:'700',color:c.terra,marginBottom:16},
 card:{backgroundColor:c.paper,borderRadius:23,borderWidth:1,borderColor:c.line,padding:18,marginBottom:14,shadowColor:'#7B5D41',shadowOpacity:.09,shadowRadius:12,shadowOffset:{width:0,height:4},elevation:2},tintedCard:{backgroundColor:'#EDF2E5',borderColor:'#DCE6D1'},
 actionPreview:{minHeight:78,backgroundColor:c.paper,borderWidth:1,borderColor:c.line,borderRadius:18,padding:9,flexDirection:'row',alignItems:'center',gap:11,marginBottom:9},previewArt:{height:58,width:64,borderRadius:12},previewTitle:{fontFamily:'Georgia',fontSize:16,lineHeight:19,fontWeight:'700',color:c.forest},
 button:{minHeight:52,backgroundColor:c.green,borderRadius:27,alignItems:'center',justifyContent:'center',paddingHorizontal:19,marginTop:10},secondary:{backgroundColor:'#F5F4E7',borderWidth:1,borderColor:'#C4D4BB'},compactButton:{minHeight:43,marginTop:3},buttonText:{fontSize:17,fontWeight:'700',color:c.paper},secondaryText:{color:c.forest},
 featuredArt:{width:'100%',height:155,borderRadius:17,marginBottom:14},taskRow:{flexDirection:'row',gap:13},taskIcon:{width:56,height:56,borderRadius:18,backgroundColor:'#EAF0DE',alignItems:'center',justifyContent:'center'},taskIconText:{fontSize:29,color:c.green},taskTitle:{fontFamily:'Georgia',fontSize:21,lineHeight:25,fontWeight:'700',color:c.forest,marginBottom:6},
 metaRow:{flexDirection:'row',justifyContent:'space-between',gap:8,paddingTop:5},actionRow:{flexDirection:'row',alignItems:'center',gap:10,marginTop:11},saveButton:{width:44,height:44,borderRadius:22,borderWidth:1,borderColor:c.line,alignItems:'center',justifyContent:'center'},saveText:{fontSize:25,color:c.terra}
});
