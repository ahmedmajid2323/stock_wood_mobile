/* eslint-disable react-native/no-inline-styles */
/* eslint-disable comma-dangle */
/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable react/jsx-no-undef */
/* eslint-disable semi */
/* eslint-disable no-trailing-spaces */
/* eslint-disable prettier/prettier */
import { useContext, useEffect, useState } from 'react';
import {Image, Pressable, StyleSheet, Text,  View, TouchableWithoutFeedback, Modal, Alert, KeyboardAvoidingView, Platform} from 'react-native';
import { ScrollView, TextInput } from 'react-native-gesture-handler';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { GlobalStateContext } from '../globaleState';
import { GlobalStateLivraison } from './bon de livraison/liv_comState';
import moment from 'moment';
import axiosMobile from '../axios';

export default function Bienvenue() {

  const { currentUser , currentToken } = useContext(GlobalStateContext)

  const [selected_index , setSelected_index] = useState('')
  const [modalCommentaire , setModalCommentaire] = useState(false)
  const [selectedDay, setSelectedDay] = useState(null);
  const [weekDays, setWeekDays] = useState([]);
  const [toggle , setToggle] = useState('')
  const [taches , setTaches] = useState([])
  const [commentaire , setCommentaire] = useState('')

  useEffect(() => {
    // Get the start of the current week (Monday)
    const startOfWeek = moment().startOf('week').add(1, 'days');
    const days = [];

    for (let i = 0; i < 7; i++) {
      days.push({
        day: startOfWeek.clone().add(i, 'days').format('DD'),
        dayOfWeek: startOfWeek.clone().add(i, 'days').format('dd'),
        date: startOfWeek.clone().add(i, 'days'),
      });
    }

    setWeekDays(days);
    setSelectedDay(moment().format('YYYY-MM-DD')); // Set today's date as selected
  }, []);

  useEffect(()=>{
    axiosMobile.get(`/users/taches/${currentUser._id}`)
    .then(({data})=>{
      setTaches(data.taches_user.filter(tache => {
        // Assuming date and tache.date are Date objects
        return tache.date === selectedDay;
      }));
    })
  },[selectedDay])
  
  const handleSelectedDate = (item , index)=>{
    setSelectedDay(item.date.format('YYYY-MM-DD'))
    setSelected_index(index)
  }

  const cancelAlert = ()=>{
    setToggle('')
  }

  const toggleTache = (id , titre)=>{
    setToggle(id)
    Alert.alert('tâche terminée !',  `Voux avez terminez la tâche : \n "${titre}" ?`,
      [
        {text: 'cancel' , onPress: cancelAlert, },
        {text: 'oui' , onPress: () => setModalCommentaire(true), }
      ]
    )
  }

  const update_tache =()=>{
    axiosMobile.post(`/users/toggle_tache/${toggle}` , {commentaire})
    .then(({data})=>{
      console.log(data.message);
      setModalCommentaire(false)
      setCommentaire('')
      setTaches(
        taches.map((tache) => {
          if (tache._id === toggle) {
            return { ...tache, tache_faite: true };
          }
          return tache;
        })
      );
    })
  } 

  return (
    <>
    <View style={styles.screen} >

        <View style={{paddingTop: 20, paddingLeft:20, marginBottom: 15}}>
          <Text style={styles.Bienvenue}>Bienvenue</Text>
          <Text style={styles.name}>{currentUser.name}</Text>
        </View>

        <View style={styles.date} >
          {weekDays.map((item , index)=>(
            
              <Pressable key={index} style={styles.jour} onPress={()=>{handleSelectedDate(item , index)}} >
                <View  style={ selectedDay == item.date.format('YYYY-MM-DD') ? styles.selected : styles.jour} >
                  <Text style={ selectedDay == item.date.format('YYYY-MM-DD') ? styles.numSelected : styles.num}>{item.day}</Text>
                  <Text style={ selectedDay == item.date.format('YYYY-MM-DD') ? styles.texSelected : styles.tex}>{item.dayOfWeek}</Text>
                  { selectedDay == item.date.format('YYYY-MM-DD') ?  <Text style={styles.point}></Text> : null}
                </View>
              </Pressable>
          ))}
        </View>

      <View style={{paddingLeft:20, marginBottom : 10}}>
        <Text style={styles.title}>Tâches d'aujourd'hui</Text>
      </View>

      <ScrollView style={{padding: 15}}>
        {taches.map((item , index)=>(
          <View key={index} style={item.tache_faite === false ? styles.box : styles.box_toggled }>
            <View style={styles.top}>
              <View>
                <Text style={item.tache_faite === false ? {fontFamily:'Inter-Bold',color:'white',fontSize:16} : {fontFamily:'Inter-Bold',color:'white',fontSize:16,textDecorationLine:'line-through'} }>{item.heure}</Text>
              </View>
              <Pressable onPress={item.tache_faite === false ? ()=>{toggleTache(item._id , item.titre)} : ()=>{}} >
                { item.tache_faite === true  
                ? <FontAwesome5 style={styles.icon}  name={'check'} /> 
                : <View style={{padding:8 , borderRadius:100 , borderWidth:3, borderColor:'#BA68C8'}}></View> }
              </Pressable>
            </View>
            <View style={{marginTop:5}}>
              <Text style={ item.tache_faite === false ?{ color:'#BA68C8', fontFamily:'Inter-Bold', fontSize: 15, letterSpacing:2} : { color:'#BA68C8', fontFamily:'Inter-Bold', fontSize: 15, letterSpacing:2,textDecorationLine:'line-through'} }>{item.titre} :</Text>
              <Text style={item.tache_faite === false ? styles.tache : {color:'white', fontFamily:'Inter-Bold' ,fontSize: 13,textDecorationLine:'line-through'}}>{item.description}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
      
    </View>

    <Modal transparent visible={modalCommentaire} >
        <View style={{justifyContent:'center',alignItems:'center', height:'100%'}}>
          <View style={{width:'80%',borderRadius:20,backgroundColor:'white',padding:10,elevation:8,alignItems:'center',justifyContent:'center'}}>

            <View style={{flexDirection:'row',alignItems:'center',justifyContent:'center',gap:40}}>
              <Image style={{width:100,height:100}} source={require('../assets/images/commentaire.png')}/>
              <View>
                <Text style={{color:'#1E293B',fontFamily:'Lato-Black',textAlign:'center'}}>Voulez-vous laisser {'\n'} un commentaire ?</Text>
                <TextInput value={commentaire} onChangeText={(text)=>{setCommentaire(text)}}
                style={{borderWidth:1,borderRadius:10,padding:5,marginTop:10,height:60,width:120}}/>
              </View>
            </View>

            <View style={{flexDirection:'row',gap:25,marginTop:20}}>

              <Pressable onPress={update_tache}
              style={{padding:10,backgroundColor:'#1E293B',borderRadius:15}}>
                <Text style={{color:'white'}}>Non</Text>
              </Pressable>

              <Pressable onPress={update_tache}
              style={{padding:10,backgroundColor:'#BA68C8',borderRadius:15}}>
                <Text style={{color:'white'}}>Ajouter</Text>
              </Pressable>

            </View>

          </View>
        </View>
    </Modal>    
    
    </>
  )
}

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  top:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomColor: '#BA68C8',
    paddingBottom: 10,
    borderBottomWidth : 2,
    alignItems:'center'
  },
  icon:{
    backgroundColor: '#BA68C8' ,
    padding: 5,
    borderRadius: 100,
    color:'#1E293B'
  },
  box:{
    backgroundColor: '#1E293B',
    padding: 12 ,
    borderRadius: 20,
    marginBottom: 10 ,
    },
  box_toggled:{
    backgroundColor: '#4A5A6F',
    padding: 12 ,
    borderRadius: 20,
    marginBottom: 10 ,
    },
  tache : {
    color:'white',
    fontFamily:'Inter-Bold',
    fontSize: 13
  },
  title:{
    color: '#1E293B',
    fontFamily :'Inter-Bold',
    fontSize: 16
  },
  Bienvenue: {
    color: '#BA68C8' ,
    fontSize: 20 ,
    fontFamily: 'Inter-Bold'
  },
  name:{
    color: '#1E293B',
    fontSize: 20,
    fontFamily: 'Inter-Bold'
  },
  date:{
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20
  },
  jour:{
    alignItems: 'center',
    padding: 15,
  },
  selected:{
    alignItems: 'center',
    backgroundColor :'#1E293B',
    padding: 15,
    borderRadius: 15,
  },
  numSelected:{
    color: 'white',
    fontFamily: 'Inter-Bold',
    fontSize: 20
  },
  texSelected:{
    color: 'white'
  },
  point:{
    backgroundColor: '#BA68C8' ,
    width: 6,
    height: 6,
    borderRadius: 10,
    marginTop: 5
  },
  num:{
    color:'#1E293B',
    fontFamily: 'Inter-Bold',
    fontSize: 18
  }
})
