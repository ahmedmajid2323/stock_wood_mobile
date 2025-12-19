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
import { View, Text ,StyleSheet, Modal, TextInput,Pressable } from 'react-native'
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import React, { useContext, useState } from 'react'
import { GlobalStateLivraison } from './liv_comState';
import { ScrollView, TouchableWithoutFeedback } from 'react-native-gesture-handler';
import axiosMobile from '../../axios';

export default function Modal1(props) {

  const {setInformation_client , information_client} = useContext(GlobalStateLivraison)

  const [modal_search , setModal_search] = useState(false)
  const [clients_list , setClients_list] = useState([])
  const [client_clicked , setClient_clicked] = useState(null)
  const [search_value , setSearch_value] = useState('')
  const [ information_client_clone , setInformation_client_clone]= useState({})

  const filteredClients = clients_list.filter(client =>
    client.name.toLowerCase().includes(search_value.toLowerCase()) ||
    client.num === Number(search_value)
  );

  const searchClients = ()=>{
    setModal_search(true)
    axiosMobile.get('/clients/all_clients')
    .then(({data})=>{
      setClients_list(data.clients)
    })
    .catch((err)=>{
      console.log(err);
    })
  }

  const SelectClient = ()=>{
    setModal_search(false)
    setInformation_client(information_client_clone)
  }

  const client_selected = (name , address , email , num)=>{
    setInformation_client_clone({
      'name': name ,
      'address': address ,
      'email': email ,
      'num': num ,
    })
  }
  

  return (
    <>
    <Modal animationType='slide' transparent 
     visible={props.visibility}>

        
        <View style={styles.modalshow}>
            <View style={styles.modal}>
                <View style={{alignItems:'center',justifyContent:'center',marginBottom:10}}>
                    <Text style={styles.title2}>{props.titre}</Text>
                </View>
                <View>
                    <Text style={{color:'#BA68C8' ,fontSize:20, marginBottom: 5}}>Informations du client</Text>
                    <View style={{justifyContent:'center', flexDirection:'row',alignItems:'center',marginBottom:10}}>
                      <View>
                        <Text style={{color: '#222B45', fontFamily: 'Inter-Bold',fontSize:17}}
                        >chercher un client existant  </Text>
                      </View>
                      <Pressable onPress={searchClients}>
                        <View style={{alignItems:'center', width: 40, backgroundColor:'#BA68C8', borderRadius: 20, padding: 12}}>
                          <FontAwesome5 name={'search'}
                          style={{fontFamily:'Lato-Black',fontSize:15,color:'white'}}/>
                        </View> 
                      </Pressable>
                    </View>
                    <ScrollView style={{height:'55%'}}>

                    <TextInput 
                    onChangeText={(text)=>(setInformation_client(prev=>({...prev, name : text})))}
                    value={information_client.name}
                    style={styles.input} placeholder='Nom du client'/>

                    <TextInput
                    onChangeText={(text)=>(setInformation_client(prev=>({...prev, address : text})))}
                    value={ information_client.address}
                    style={styles.input} placeholder='Adresse'/>

                    <TextInput
                    onChangeText={(text)=>(setInformation_client(prev=>({...prev, email : text})))}
                    value={information_client.email}
                    style={styles.input} placeholder='email'/>

                    <TextInput
                    onChangeText={(text)=>(setInformation_client(prev=>({...prev, num : text})))}
                    value={information_client.num ? String(information_client.num) : null} keyboardType='numeric'
                    style={styles.input} placeholder='num de telephone'/>

                    </ScrollView>
                </View>
                <View style={{justifyContent:'space-around', flexDirection:'row',marginTop:20}}>
                    <Pressable onPress={props.setThisModalOff}> 
                        <View style={{alignItems:'center', width: 80, backgroundColor:'#BA68C8', borderRadius: 20, padding: 15}}>
                          <FontAwesome5 name={'arrow-left'}
                          style={{fontFamily:'Lato-Black',fontSize:20,color:'white'}}/>
                        </View> 
                    </Pressable>
                    <Pressable onPress={props.setTheLivraisonModalOn}> 
                        <View style={{alignItems:'center', width: 80, backgroundColor:'#BA68C8', borderRadius: 20, padding: 15}}>
                        <FontAwesome5 name={'arrow-right'}
                        style={{fontFamily:'Lato-Black',fontSize:20,color:'white'}}/>
                        </View> 
                    </Pressable>
                </View>
                
            </View>
        </View>
       
    </Modal>

    {/***************************************** SEARCH CLIENT MODULE ***************************************************/}
    <Modal animationType='fade' transparent onRequestClose={()=>{setModal_search(false)}}
    visible={modal_search}>

      <View style={{justifyContent: 'center', alignItems:'center', height:'100%'}}>
        <View style={styles.searchmodal}>

          <Text style={{color: 'white',fontFamily:'Lato-Black',fontSize:20 }}
          >chercher un client : {'\n'}</Text>
          <TextInput style={styles.search} onChangeText={(text)=>{setSearch_value(text)}}
          placeholder='search...'/> 
          <FontAwesome5 name={'search'}
          style={{fontFamily:'Lato-Black',fontSize:18,color:'#222B45',position:'absolute',left:'88%',top:'16.5%'}}/>
          <ScrollView style={{width:'90%',height:'50%', marginBottom:20,borderRadius:20}}>

            {
              filteredClients.map(
                (item , i)=>(
                  <Pressable key={i}
                  onPress={()=>{client_selected(item.name , item.address, item.email , item.num)}}
                  style={item.num === information_client_clone.num ? styles.client_box_selected : styles.client_box} >
                    <View >
                      <Text style={item.num === information_client_clone.num ? {color:'#222B45', fontFamily:'Lato-Black'} : {color:'#222B45', fontFamily:'Lato-Black'} }
                      >{item.name}</Text>
                    </View>
                    <View>
                      <Text style={item.num === information_client_clone.num ? {color:'#222B45', fontFamily:'Lato-Black'} : {color:'#222B45', fontFamily:'Lato-Black'} }
                      >{item.num}</Text>
                    </View>
                  </Pressable>
                )
              )
            }
            
          </ScrollView>
          <Pressable onPress={SelectClient}>
            <View style={{alignItems:'center', width: 80, backgroundColor:'#BA68C8', borderRadius: 20, padding: 10,marginBottom:10}}>
              <Text style={{color: 'white',fontFamily:'Inter-Bold',fontSize:15}}>Ajouter</Text>
            </View> 
          </Pressable>

        </View>
      </View>

    </Modal>

    </>
  )
}

const styles = StyleSheet.create({
  client_box:{
    borderWidth: 1 ,
    borderColor:'lightgray',
    backgroundColor:'white',
    padding: 8,
    paddingRight: 15,
    paddingLeft: 15,
    justifyContent:'space-between',
    flexDirection:'row'
  },
  client_box_selected:{
    borderWidth: 1 ,
    borderColor:'lightgray',
    backgroundColor:'gray',
    padding: 8,
    paddingRight: 15,
    paddingLeft: 15,
    justifyContent:'space-between',
    flexDirection:'row'
  },
  search:{
    borderWidth: 1 ,
    borderColor:'lightgray',
    backgroundColor:'white',
    borderRadius: 10,
    width:'90%',
    padding: 5,
    paddingLeft: 20,
    marginBottom: 20,
    color:'black',
    fontWeight: '600'
},
searchmodal:{
  height: '70%' , 
  width: '80%' ,
  backgroundColor:'#222B45',
  padding:15,
  borderRadius: 25,
  alignItems:'center'
},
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
  icon:{
    fontSize: 20,
    color: "white",
    padding: 10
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
    fontSize: 23,
    textAlign:'center'
  }
    });