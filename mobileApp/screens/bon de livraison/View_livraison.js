/* eslint-disable quotes */
/* eslint-disable comma-dangle */
/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable react/jsx-no-undef */
/* eslint-disable semi */
/* eslint-disable no-trailing-spaces */
/* eslint-disable prettier/prettier */

import { useContext, useState } from "react";
import { Dimensions, Image, Modal, Pressable, ScrollView, StyleSheet, Text, TouchableWithoutFeedback, View } from "react-native";
import { GlobalStateLivraison } from "./liv_comState";
import Pdf from 'react-native-pdf';
import Share from 'react-native-share';
import axiosMobile from "../../axios";
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';


export default function View_livraison() {

  const {edit} = useContext(GlobalStateLivraison)

  const [modal_status , setModal_status] = useState(false)
  const [modal_updated , setModal_updated] = useState(false)
  const [status_selcted , setStatus_selected] = useState('')
  const [status_update , setStatus_update] = useState('')
  const [id_bon , setId_bon] = useState('')

  const etat =[
    {name:'annulé' , color:'red'},
    {name:'delivré' , color:'green'},
    {name:'en cours..' , color:'yellow'},
  ]

  const open_modal = (status , id)=>{
    setId_bon(id)
    setStatus_selected(status)
    setModal_status(true)
  }

  const etat_filtred = etat.filter((e)=>e.name !== status_selcted)

  const update = ()=>{
    axiosMobile.post('/users/update_status', {status_update , id_bon})
    .then(({data})=>{
      setModal_status(false)
      setModal_updated(true)
      setTimeout(() => {
        setModal_updated(false);
      }, 1500);
    })
  }

  const sharepdf = async (filePath , num) =>{
    try {
      const options = {
          title: `Bon de livraison n°${num}`,
          url: `file://${filePath}`,
          type: 'application/pdf',
          failOnCancel: false,
      };
      await Share.open(options);
    } catch (error) {
      console.log('Error sharing PDF:', error);
    }
  }

  return (
    <>
    <View style={{padding:10,height:560}}>

      <View style={{alignItems:'center',padding:15,marginBottom:20}} >
        <Text style={{fontFamily:'Poppins-Black',color:'#BA68C8',fontSize:25}} >Commande n°: {edit.numero_commande}</Text>
      </View>

      <ScrollView>
      {
        edit.bon_livraison.map((item , index)=>(
          <View key={index} style={{marginBottom: 25}}>
            <View style={{flexDirection:'row',justifyContent:'space-between',marginBottom:10}}>
              <Text style={{fontFamily:'Poppins-Black',color:'#BA68C8',fontSize:20}} >Bon de livraison n° {item.information_livraison.numero_livraison} :</Text>
              <Pressable onPress={()=>{open_modal(item.status , item._id)}}
              style={item.status === 'delivré' ? {backgroundColor:'green',borderRadius:10,padding:10,justifyContent:'center',justifyContent:'center',elevation:5} :
                     item.status === 'annulé' ? {backgroundColor:'red',borderRadius:10,padding:10,justifyContent:'center',justifyContent:'center',elevation:5}:
                     {backgroundColor:'yellow',borderRadius:10,padding:10,justifyContent:'center',justifyContent:'center',elevation:5}} >
                <Text style={{color:'#101540',fontFamily:'Lato-Black'}}>{item.status}</Text>
              </Pressable>
            </View>
            <Pressable onPress={()=>{sharepdf(item.file_path , item.information_livraison.numero_livraison)}} 
            style={{backgroundColor:'#BA68C8',borderRadius:10,padding:10,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:5,marginBottom:10}} >
              <FontAwesome5 name='share' style={{color:'white',fontSize:15}}/>
              <Text style={{color:'white',fontSize:15}}>share</Text>
            </Pressable>
            <View style={{borderWidth:1,borderColor:'gray',alignItems:'center',justifyContent:'center',padding:5}}>
              <Pdf source={{ uri: `file://${item.file_path}`}}
              style={styles.pdf} />
            </View>
        </View>
        ))
      }
        
        
      </ScrollView>

        
    </View>

      <Modal transparent visible={modal_status} >
        <TouchableWithoutFeedback >
          <View style={{justifyContent:'center',alignItems:'center', height:'100%',backgroundColor:'rgba(0, 0, 0, 0.5)'}}>
            <View style={{width:'60%',borderRadius:20,backgroundColor:'white',padding:20,elevation:8,alignItems:'center'}}>

              <Text style={{color:'#101540',fontFamily:'Inter-Bold',fontSize:15,marginBottom:20}}>Mettre à jour ?</Text>

              <View style={{flexDirection:'row',gap:10,marginBottom:20}} >
                {
                  etat_filtred.map((item , index)=>(
                    <Pressable key={index} onPress={()=>{setStatus_update(item.name)}}
                    style={{backgroundColor: item.color,borderRadius:10,padding:10,justifyContent:'center',justifyContent:'center',elevation:1}}>
                      <Text style={{color:'#101540',fontFamily:'Lato-Black'}}>{item.name}</Text>
                    </Pressable>
                  ))
                }
              </View>
              
              {
                status_update ? 
                <Pressable onPress={update}
                style={{borderRadius:10,borderColor:'#101540',padding:10,justifyContent:'center',justifyContent:'center',borderWidth:2}}>
                  <Text style={{color:'#101540',fontFamily:'Lato-Black'}}>Confirmer</Text>
                </Pressable>
                : null
              }
              
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      <Modal visible={modal_updated} transparent >
        <View style={{justifyContent:'center',alignItems:'center', height:'100%',backgroundColor:'rgba(0, 0, 0, 0.4)'}}>
          <View style={{borderRadius:20,backgroundColor:'white',padding:30,elevation:8,alignItems:'center'}}>
            <Image source={require('../../assets/images/check_16627308.png')} style={{width:80,height:80,marginBottom:10}}/>
            <Text style={{fontFamily:'Lato-Black',color:'green',fontSize:15}}>Updated successfully !</Text>
          </View>
        </View>
      </Modal>

    </>
  )
}


const styles = StyleSheet.create({
  pdf:{
    width: 380,
    height:500,
  }
})
