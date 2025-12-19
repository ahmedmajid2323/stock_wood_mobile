/* eslint-disable jsx-quotes */
/*-disable jsx-quotes */
/* eslint-disable react-native/no-inline-styles */
/* eslint-disable eol-last */
/* eslint-disable quotes */
/* eslint-disable comma-dangle */
/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable react/jsx-no-undef */
/* eslint-disable semi */
/* eslint-disable no-trailing-spaces */
/* eslint-disable prettier/prettier */
import React, { useContext } from 'react'
import { useState } from 'react';
import { View, Text , StyleSheet, Pressable, Modal, Button} from 'react-native'
import { ScrollView, TextInput } from 'react-native-gesture-handler';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { GlobalStateLivraison } from './liv_comState';
import DatePicker from 'react-native-date-picker';

export default function Modal2(props) {

  const {information_livraison , setInformation_livraison, information_client} = useContext(GlobalStateLivraison)

  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(new Date());
  const [id_commande, setId_commande] = useState('');
  const [id_livraison, setId_livraison] = useState('');
  
  const nextModal = ()=>{
    setInformation_livraison(prev=>({...prev, date_prevue: date}))
    props.setProductModalOn(true)
  }
  

  return (
    <Modal animationType='slide' transparent
     visible={props.visibility}>

        <View style={styles.modalshow}>
            <View style={styles.modal}>
                <View style={{alignItems:'center'}}>
                    <Text style={styles.title2}>Ajouter les informations{'\n'}{'\n'}</Text>
                </View>
                <View>
                    <Text style={{color:'#BA68C8' ,fontSize:20, marginBottom: 5}}>Informations du livraison</Text>
                    <ScrollView style={{height:'55%'}}>

                        <Text>N° bon de livraison:</Text>
                        <TextInput editable={false}
                        onChangeText={(text)=>setInformation_livraison(prev=>({...prev , reference : text}))}
                        value={String(information_livraison.numero_livraison)}
                        style={styles.input} placeholder='Numéro du bon de livraison'/>

                        <Text>N° commande:</Text>
                        <TextInput editable={false}
                        onChangeText={(text)=>setInformation_livraison(prev=>({...prev , reference : text}))}
                        value={String(information_livraison.numero_commande)}
                        style={styles.input} placeholder='Numéro du commande'/>

                        <View style={{marginBottom:30}}>
                          <Text style={{marginBottom:10,color:'#222B45',fontFamily:'Lato-Black',fontSize:16}}>Date de livraison prévue : <Text style={{color:'#BA68C8'}}>{date.toDateString()}</Text></Text>
                          <Pressable onPress={() => setOpen(true)} >
                            <View style={{backgroundColor:'#222B45',alignItems:'center',borderRadius:30,height:50,justifyContent:'center'}}>
                              <Text style={{color:'white',fontFamily:'Lato-Black',fontSize:18}}>Select date</Text>
                            </View>
                          </Pressable>
                          <DatePicker
                            modal
                            open={open}
                            date={date}
                            onConfirm={(date) => {
                              setOpen(false);
                              setDate(date);
                            }}
                            onCancel={() => setOpen(false)}
                        />
                        </View>
                       
                    </ScrollView>
                    
                </View>
                <View style={{justifyContent:'space-around', flexDirection:'row',marginTop:20}}>
                    <Pressable onPress={props.setThisModalOff}> 
                        <View style={{alignItems:'center', width: 80, backgroundColor:'#BA68C8', borderRadius: 20, padding: 15}}>
                        <FontAwesome5 name={'arrow-left'}
                        style={{fontFamily:'Lato-Black',fontSize:20,color:'white'}}/>
                        </View> 
                    </Pressable>
                    <Pressable onPress={nextModal}> 
                        <View style={{alignItems:'center', width: 80, backgroundColor:'#BA68C8', borderRadius: 20, padding: 15}}>
                        <FontAwesome5 name={'arrow-right'}
                        style={{fontFamily:'Lato-Black',fontSize:20,color:'white'}}/>
                        </View> 
                    </Pressable>
                </View>
                
            </View>
        </View>

    </Modal>
  )
}

const styles = StyleSheet.create({
  modalshow:{
      justifyContent:'flex-end',
      flex: 1
  },
  input:{
      borderWidth: 1 ,
      borderColor:'lightgray',
      borderRadius: 10,
      padding: 15,
      marginBottom: 30,
      color:'black',
      fontWeight: '600'
  },
  inputBlock:{
      flexDirection:'row',
      gap: 5,
  },
  inputBox:{
      borderWidth: 1 ,
      borderColor:'lightgray',
      borderRadius: 10,
      padding: 15,
      color:'black',
      fontWeight: '600',
      width:'32.4%'
  },
  inputBox1:{
      borderWidth: 1 ,
      borderColor:'lightgray',
      borderRadius: 10,
      padding: 15,
      color:'black',
      fontWeight: '600',
      width:'49%'
  },
  inputBox2:{
      borderWidth: 1 ,
      borderColor:'lightgray',
      borderRadius: 10,
      padding: 15,
      color:'black',
      fontWeight: '600',
      width:'150%'
  },
  bottom:{
    borderTopEndRadius: 20 ,
    borderTopLeftRadius: 20 ,
    backgroundColor:'white',
    elevation: 50,
    flex: 3.5,
    padding : 20
  },
  modal:{
    borderTopEndRadius: 20 ,
    borderTopLeftRadius: 20 ,
    backgroundColor:'white',
    elevation: 50,
    width : '100%',
    height:'78.3%',
    padding : 20
  },
  title:{
    alignItems: 'center'
  },
  titleHide:{
    alignItems: 'center',
    marginTop: 41.5
  },
  title1:{
    color: '#BA68C8',
    fontFamily: 'Inter-Bold',
    fontSize: 23,
  },
  title2:{
    color: '#222B45',
    fontFamily: 'Inter-Bold',
    fontSize: 23
  } 
});
    