/* eslint-disable quotes */
/* eslint-disable comma-dangle */
/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable react/jsx-no-undef */
/* eslint-disable semi */
/* eslint-disable no-trailing-spaces */
/* eslint-disable prettier/prettier */
import { useContext, useEffect, useState } from 'react';
import {Alert, Image, Modal, Pressable, ScrollView, StyleSheet, Text,  TextInput,  TouchableWithoutFeedback,  View} from 'react-native';
import { GlobalStateLivraison } from './liv_comState';
import axiosMobile from '../../axios';
import { useIsFocused } from '@react-navigation/native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { GlobalStateContext } from '../../globaleState';
import moment from 'moment';

export default function Add({navigation}) {

  const { message_succes ,setEdit,setIformation_livreur, setInformation_client, setId_commande, setInformation_livraison, setMessage_succes , id_commande, information_client,produit, setProduit} = useContext(GlobalStateLivraison)
  const {currentUser} = useContext(GlobalStateContext)

  const [visibility , setVisibility] = useState(false)
  const [historique_commandes , setHistorique_commades] = useState([])
  const [commande_details , setCommande_details] = useState({})
  const [modal_details_commande , setModal_details_commande] = useState(false)

  const isFocused = useIsFocused();

  useEffect(() => {
    if(message_succes && isFocused)
    {
      setId_commande('')
      setVisibility(true)
    }
    else if(isFocused && id_commande) 
      {
      axiosMobile.get(`/users/get_commande/${id_commande}`)
        .then(({ data }) => {
          setInformation_livraison(prev => ({ ...prev, numero_commande: data.commande.numero_commande }))
          setInformation_livraison(prev => ({ ...prev, numero_livraison: data.num_livraison }))
          setProduit(data.commande.produit);
          setInformation_client(data.commande.information_client);
          setInformation_client(prev => ({ ...prev, id: data.client_id[0]._id }));
          navigation.navigate('creation');
        })
        .catch((error) => {
          console.log(`Could not fetch the command with the id : ${id_commande}: `, error);
        });
    }
  }, [id_commande, isFocused]);

  useEffect(()=>{
    axiosMobile.get(`/users/get_user_commande/${currentUser._id}`)
    .then(({data})=>{
      setHistorique_commades(data.commande);
    })
  },[isFocused])

  const modalExit = ()=>{
    setMessage_succes('')
    setIformation_livreur({})
    setInformation_client({})
    setInformation_livraison({})
    setProduit([])
    setVisibility(false)
  }  

  const view_details = (item)=>{
    setCommande_details(item)
    setModal_details_commande(true)
  }

  const edit = (commande) =>{
    setEdit(commande);
    navigation.navigate('edit')
  }
  

  return (
    <>

    <View style={styles.page}>

      <View style={{flexDirection:'row',gap:10,height:45}}>
        <TextInput style={{padding:5,paddingLeft:20,borderRadius:20,elevation:10,backgroundColor:'white',width:'85%'}}
        placeholder='chercher en n° de commande..' />
        <Pressable style={{padding:5,borderRadius:20,elevation:10,backgroundColor:'white',justifyContent:'center',alignItems:'center',width:45}}>
          <Image style={{width:25,height:23}}
          source={require('../../assets/images/filter.png')} />
        </Pressable>
      </View> 

      <ScrollView style={{marginTop:30,height:560}}>
        <View style={{alignItems:'center'}}>

          {historique_commandes.map((item , index)=>(
            <View key={index} style={{backgroundColor:'#101540',borderRadius:15,elevation:5,padding:15,width:'95%',marginBottom:15}}>

              <View style={{justifyContent:'space-between',flexDirection:'row',borderBottomWidth:2,borderColor:'#BA68C8',paddingBottom:5}}>
                <Text style={{color:'white'}}>{moment(item.date_creation).format('YYYY-MM-DD')}</Text>
                <View style={{flexDirection:'row',alignItems:'center'}}>
                  <Text style={{color:'white'}}>{item.status == true ? 'traitée ' : 'non taitée '} </Text>
                  {
                    item.status == true ?
                    <FontAwesome5 style={{color:'green'}}  name={'check'} /> :
                    <FontAwesome5 style={{color:'red'}}  name={'times'} />
                  }
                </View>
              </View>

              <View style={{marginTop:10,marginBottom:15}}>

                <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
                  <Text style={{color:'white'}}>Commande n° {item.numero_commande} : {'\n'}</Text>
                  <Pressable onPress={()=>{view_details(item)}}
                  style={{backgroundColor:'#BA68C8',padding:7,borderRadius:10,alignItems:'center',justifyContent:'center'}}>
                    <FontAwesome5 name='eye' style={{fontSize:20,color:'#101540'}}/>
                  </Pressable>

                </View>
                {
                  item.bon_livraison ?
                   item.bon_livraison.map((elt , i)=>(
                    <View key={i} style={{flexDirection:'row',justifyContent:'space-between'}}>
                      <Text style={{color:'white'}}>BL - {elt.numero_livraison}</Text>
                      <Text 
                      style={elt.status === 'en cours..' ? {color:'yellow'} : 
                      elt.status === 'annulé' ? {color:'red'} : 
                      elt.status === 'delivré' ? {color:'green'} : {color:'white'} }>
                        {elt.status}
                      </Text>
                    </View>
                   ))
                  :
                  null
                }
              </View>

              <View style={{justifyContent:'space-around',flexDirection:'row'}}> 
                <Pressable onPress={()=>{setId_commande(item._id)}}
                style={{backgroundColor:'#BA68C8',padding:7,borderRadius:30,width:35,alignItems:'center'}}>
                  <FontAwesome5 name='plus' style={{fontSize:20,color:'#101540'}} /> 
                </Pressable>
                <Pressable onPress={()=>{edit(item)}} 
                style={{backgroundColor:'#BA68C8',padding:7,borderRadius:30,width:35,alignItems:'center'}}>
                  <MaterialIcons name='edit' style={{fontSize:20,color:'#101540'}} /> 
                </Pressable>
              </View>
            </View>
          ))}

        </View>
      </ScrollView> 
      
    </View>
    
    {message_succes ? <Modal transparent visible={visibility}>
      <View style={{justifyContent:'center',alignItems:'center', height:'100%'}}>
        <View style={{height:'30%',width:'60%',borderRadius:20,backgroundColor:'white',padding:20,elevation:8}}>
          <View style={{alignItems:'center'}}>
            <Image style={{width:60,height:60, marginBottom:10}}
            source={require('../../assets/images/success.png')} />
          </View>
          <View style={{alignItems:'center'}}>
            <Text>{message_succes}</Text>
          </View>
          <View style={{justifyContent:'center',alignItems:'center',marginTop:10}}>
            <Pressable onPress={modalExit}
            style={{backgroundColor:'#37CD3A', padding:7, width:60,alignItems:'center',borderRadius:20}}>
              <Text>OK</Text>
            </Pressable>
          </View>
          
        </View>
      </View>

    </Modal> : null }

    <Modal visible={modal_details_commande} transparent > 
      <TouchableWithoutFeedback onPress={()=>{setModal_details_commande(false)}}>
        <View style={{justifyContent:'center',alignItems:'center', height:'100%',backgroundColor:'rgba(0, 0, 0, 0.5)'}}>
          <View style={{width:'75%',borderRadius:20,backgroundColor:'white',padding:20,elevation:8}}>

            <View style={{borderBottomWidth:2,borderBottomColor:'#BA68C8',width:'100%',alignItems:'center',marginBottom:10}}>
              <Text style={{fontFamily:'Poppins-Black',color:'#BA68C8'}}>Commande n°: {commande_details.numero_commande}</Text>
            </View>
            <View style={{marginBottom:10}}>
              <Text style={{fontFamily:'Poppins-Black',color:'#BA68C8'}}>Client :</Text>
              <Text>{commande_details?.information_client?.name}</Text>
              <Text>{commande_details?.information_client?.address}</Text>
              <Text>{commande_details?.information_client?.email}</Text>
              <Text>{commande_details?.information_client?.num}</Text>
            </View>
            <View style={{}}>
              <Text style={{fontFamily:'Poppins-Black',color:'#BA68C8'}}>Produits :</Text>
              <View style={{flexDirection:'row',justifyContent:'space-evenly',borderBottomWidth:1,borderBottomColor:'#101540',paddingBottom:7}}>
                <Text style={{color:'#101540',fontFamily:'Lato-Black'}}>reference</Text>
                <Text style={{color:'#101540',fontFamily:'Lato-Black'}}>produit</Text>
                <Text style={{color:'#101540',fontFamily:'Lato-Black'}}>quantité</Text>
              </View>
                {
                  commande_details?.produit?.map((item , index)=>(
                    <View key={index} style={{flexDirection:'row',justifyContent:'space-evenly',borderBottomWidth:1,borderBottomColor:'#101540',paddingBottom:7,paddingRight:25,paddingTop:5}}>
                      <Text>{item.ref}</Text>
                      <Text>{item.nom}</Text>
                      <Text>{item.quantité}</Text>
                    </View>
                  ))
                }
            </View>

          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>

    </>
       
  )
}

const styles = StyleSheet.create({
  creer:{
    alignItems:'center',
    padding: 20,
    backgroundColor:'#BA68C8',
    borderRadius: 20
  },
 page:{
  padding: 10,
 },
 title:{
  color: "#101540",
  fontFamily: 'Inter-Bold' ,
  fontSize: 25 ,
  margin: 15 ,
 }
});
