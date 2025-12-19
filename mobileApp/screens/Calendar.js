/* eslint-disable comma-dangle */
/* eslint-disable jsx-quotes */
/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable react/jsx-no-undef */
/* eslint-disable semi */
/* eslint-disable no-trailing-spaces */
/* eslint-disable prettier/prettier */
import { useContext, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text,  View,TouchableWithoutFeedback, Image, ScrollView} from 'react-native';
import {Calendar} from 'react-native-calendars';
import { TextInput } from 'react-native-gesture-handler';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import DatePicker from 'react-native-date-picker';
import Modal1 from './bon de livraison/Modal1';
import { GlobalStateLivraison } from './bon de livraison/liv_comState';
import axiosMobile from '../axios';
import { GlobalStateContext } from '../globaleState';


export default function Calendrier({navigation}) {

  const { Inf_produit_commande,id_commande, setInf_produit_commande, information_client, setInformation_client, setId_commande } = useContext(GlobalStateLivraison)
  const {currentUser} = useContext(GlobalStateContext)

  const [currentUser_id, setCurrentuser_id] = useState(currentUser._id);
  const [selectedDate, setSelectedDate] = useState('');
  const [error_modal , setError_modal] = useState(false)
  const [modal_client , setModal_client] = useState(false)
  const [modal_produit , setModal_produit] = useState(false)
  const [modal_success_commande , setModal_success_commande] = useState(false)
  const [count , setCount] = useState(1) 
  const [searchModule , setSearchModule] = useState(false) 
  const [all_products , setAll_products] = useState([])
  const [indexProduct , setIndexProduct] = useState()
  const [produit_clone , setProduit_clone] = useState({})

  const handleCreation = ()=>{
    if(!selectedDate){
      setError_modal(true)
    }
    else
    {
      setModal_client(true)
    }
  }

  const searchProducts = (index)=>{
    setIndexProduct(index)
    setSearchModule(true)
    axiosMobile.get('/produits/all_stock_inf')
    .then(({data})=>{
      setAll_products(data.products)
    })
    .catch((err)=>{
      console.log("error fetching products :" , err);
    })
  }

  function addProduct(){
    setCount(count + 1)
    setInf_produit_commande(prev=>[...prev, {
      nom:'',
      ref:'',
      quantité:0,
      MT:0,
      TVA: 19
    }])
  }

  const handleProductChange = (index , key , value)=>{
    const updatedProducts = Inf_produit_commande.map((item, i) => {
      if (i === index) {
        const updatedItem = { ...item, [key]: value || 0 };
        
        // Update PU_HT_NET and MT based on new values
        const MT = updatedItem.quantité * updatedItem.PU_HT;

        return { ...updatedItem, MT };
      }
      return item;
    });
    setInf_produit_commande(updatedProducts);
  }

  const handleProductChange_object = (index , change)=>{
    const updatedProducts = Inf_produit_commande.map((item, i) => {
      if (i === index) {
        const updatedItem = { ...item, ...change };
        
        // Update PU_HT_NET and MT based on new values
        const MT = updatedItem.quantité * updatedItem.PU_HT;
  
        return { ...updatedItem, MT };
      }
      return item;
    });
  
    setInf_produit_commande(updatedProducts);
  }

  const handleProductSelected = (index)=>{
    const object = {
      ref: all_products[index].reference,
      nom: all_products[index].nom,
      PU_HT: all_products[index].priceDetails.PU_HT,
    }
    handleProductChange_object(indexProduct , object);
  }  

  const handleFormSubmit = ()=>{

    axiosMobile.post('/users/store_commande', {information_client , Inf_produit_commande, selectedDate, currentUser_id })
    .then((response)=> {
      if(response.status == 200){
        setId_commande(response.data.cmd_id)
        setModal_produit(false)
        setModal_client(false)
        setModal_success_commande(true)
      }
    })
    .catch((error)=>{
      console.log('error storing command: ', error);
    })

  }

  const creerBonLivraison =()=>{
    setInformation_client({})
    setInf_produit_commande([{
      nom:'',
      ref:'',
      quantité:0,
      MT:0,
      TVA:19
    }])
    navigation.navigate('bondelivraison')
    setModal_success_commande(false)
  }

  const closeModalSucces = ()=>{
    setInformation_client({})
    setInf_produit_commande([{
      nom:'',
      ref:'',
      quantité:0,
      MT:0,
      TVA:19
    }])
    setId_commande('')
    setModal_success_commande(false)
  }

  return (
    <>
    <View style={styles.screen}>
        <Calendar
        onDayPress={(day) => {
          setSelectedDate(day.dateString);
        }}
        markedDates={{
          [selectedDate]: { selected: true, marked: true, selectedColor: '#BA68C8' },
        }}
        />
        <Pressable onPress={handleCreation}
         style={styles.add}>
          <FontAwesome5 style={styles.icon}  name={'plus'} />
        </Pressable>
    </View>

    {/**************************** MODAL FOR ERROR ********************************/}

    <Modal transparent animationType='fade'
    visible={error_modal} >
      <TouchableWithoutFeedback onPress={() => setError_modal(false)}>
        <View style={{justifyContent:'center',alignItems:'center', height:'100%'}}>
          <View style={{height:'20%',width:'60%',borderRadius:20,backgroundColor:'white',padding:20,elevation:8,alignItems:'center'}}>
        
          <Image style={{width:60,height:60, marginBottom:10}}
          source={require('../assets/images/calendar_error.png')}/>
          <Text style={{fontFamily:'Poppins-Black',color:'#4A0709'}}>Svp selectionner une date !</Text>
          </View>
        </View>
        </TouchableWithoutFeedback> 
    </Modal>

    {/************************** CLIENT MODAL *************************************/}

    <Modal1
    titre={`ajouter une commande "${selectedDate}"`}
    visibility={modal_client}
    setThisModalOff={()=>{setModal_client(false)}}
    setTheLivraisonModalOn={()=>{setModal_produit(true)}}    
    />

    {/************************** PRODUIT MODAL *************************************/}

    <Modal animationType='slide' transparent
    visible={modal_produit} >
      <View style={styles.modalshow}>
        <View style={styles.modal}>

          <View style={{alignItems:'center'}}>
              <Text style={styles.title2}>Ajouter les informations{'\n'}{'\n'}</Text>
          </View>

          <View>
            <Text style={{color:'#BA68C8' ,fontSize:20, marginBottom: 5}}>Informations du produit</Text>
            <ScrollView style={{height:'55%'}}>

            {Array.from({ length: count }, (_, i) => (
              <View key={i} >

              <View style={{justifyContent:'space-between', flexDirection:'row', marginBottom: 5}}>
                <Pressable onPress={()=>addProduct()}
                style={{alignItems:'flex-end',marginRight:5}}>
                  <View style={{backgroundColor:'#BA68C8',width:40,padding:10,borderRadius:10, alignItems:'center'}}>
                      <FontAwesome5 name={'plus'} style={{color:'white', fontSize:15}} />
                  </View>
                </Pressable>
                  
                <Pressable onPress={()=>{searchProducts(i)}}>
                  <View style={{backgroundColor:'#BA68C8',width:40,padding:10,borderRadius:10, alignItems:'center'}}>
                      <FontAwesome5 name={'search'} style={{color:'white',fontSize:15}} />
                  </View>
                </Pressable>
              </View>

              <View style={{flexDirection:'column',marginBottom:15, borderBottomWidth:1, paddingBottom:15, borderColor:'#222B45',gap:5}}>
                  <View style={styles.inputBlock}>
                      <TextInput
                      value={Inf_produit_commande[i]?.ref}
                      onChangeText={(text)=>handleProductChange( i , 'ref' , text)}
                      style={styles.inputBox} placeholder='Réf produit' />

                      <TextInput
                      value={String(Inf_produit_commande[i]?.nom)}
                      onChangeText={(text)=>handleProductChange( i , 'nom' , text)}
                      keyboardType='numeric' style={styles.inputBox} placeholder='nom du produit' />
                  </View>
                  <View style={{flexDirection:'row', gap: 5}}>
                      <TextInput 
                      value={Inf_produit_commande[i]?.quantité}
                      onChangeText={(text)=>handleProductChange( i , 'quantité' , text)}
                      keyboardType='numeric' style={styles.inputBox} placeholder='Quantité' />

                      <TextInput 
                      value={String(Inf_produit_commande[i]?.MT)}
                      onChangeText={(text)=>handleProductChange( i , 'MT' , text)}
                      keyboardType='numeric' style={styles.inputBox1} placeholder='Montant total' />
                  </View>
              </View>
              </View>
            ))}

            </ScrollView>
          </View>

          <View style={{justifyContent:'space-around', flexDirection:'row',marginTop:20}}>
              <Pressable onPress={()=>{setModal_produit(false)}}> 
                  <View style={{alignItems:'center', width: 80, backgroundColor:'#BA68C8', borderRadius: 20, padding: 15}}>
                  <FontAwesome5 name={'arrow-left'}
                  style={{fontFamily:'Lato-Black',fontSize:20,color:'white'}}/>
                  </View> 
              </Pressable>
              
              <Pressable onPress={handleFormSubmit}> 
                  <View style={{alignItems:'center', width: 80, backgroundColor:'#BA68C8', borderRadius: 20, padding: 15}}>
                  <Text
                  style={{fontFamily:'Lato-Black',fontSize:20,color:'white'}}>créer</Text>
                  </View> 
              </Pressable>
          </View>

        </View>
      </View>
      
    </Modal>

    <Modal transparent
    visible={searchModule}>

      <View style={{justifyContent:'center',alignItems:'center',height:'100%'}}>
        <View style={{width:'80%',height:'80%',backgroundColor:'#222B45',borderRadius:20, alignItems:'center',padding:15}}>

        <Text style={{color: 'white',fontFamily:'Lato-Black',fontSize:20 }}
        >chercher un produit : {'\n'}</Text>

        <View style={{justifyContent:'space-around', flexDirection:'row',width:'100%',marginBottom:15}}>
          <View style={{flexDirection:'row',alignItems:'center'}}>
            <View style={{backgroundColor:'#d65c5c', borderRadius:20,padding:5,width:10}}></View>
            <View>
              <Text style={{color:'white'}}> hors stock</Text>
            </View>
          </View>
          <View style={{flexDirection:'row',alignItems:'center'}}>
            <View style={{backgroundColor:'#d4d65c', borderRadius:20,padding:5,width:10}}></View>
            <View>
              <Text style={{color:'white'}}> stock faible</Text>
            </View>
          </View>
        </View>

        <TextInput style={styles.search} onChangeText={(text)=>{setSearch_value(text)}}
        placeholder='search...'/> 
        <FontAwesome5 name={'search'}
        style={{fontFamily:'Lato-Black',fontSize:18,color:'#222B45',position:'absolute',left:'88%',top:'20.7%'}}/>

        <ScrollView style={{width:'100%',marginBottom:20}}>

             {
              all_products.map((item , index)=>(
                <Pressable key={index} onPress={()=>{handleProductSelected(index)}}
                 style={item.stockDetails.quantite_en_stock < item.stockDetails.reorder_point ? styles.product_box_yellow :
                        item.stockDetails.quantite_en_stock == 0 ? styles.product_box_red :
                        styles.product_box }>  
                  <Text style={{color:'#222B45', fontFamily:'Lato-Black'}}>{item.nom}</Text>
                  <Text style={{color:'#222B45', fontFamily:'Lato-Black'}}>{item.reference}</Text>
                </Pressable>
              ))
             }

        </ScrollView>

        <Pressable onPress={(SelectClient=>{setSearchModule(false)})}>
          <View style={{alignItems:'center', width: 80, backgroundColor:'#BA68C8', borderRadius: 20, padding: 10,marginBottom:10}}>
            <Text style={{color: 'white',fontFamily:'Inter-Bold',fontSize:15}}>Ajouter</Text>
          </View> 
        </Pressable>

        </View>
      </View>

    </Modal>

    {/******************************************* MODAL SUCCESS CREATION COMMANDE **********************************/}

    <Modal transparent visible={modal_success_commande}>
      <TouchableWithoutFeedback onPress={closeModalSucces}>
        <View style={{justifyContent:'center',alignItems:'center', height:'100%'}}>
          <View style={{height:'35%',width:'60%',borderRadius:20,backgroundColor:'white',padding:20,paddingTop:25,elevation:20}}>

              <View style={{alignItems:'center'}}>
                <Image style={{width:60,height:60, marginBottom:10}}
                source={require('./../assets/images/success.png')} />
              </View>
              <View style={{alignItems:'center'}}>
                <Text>commande créée avec succes !</Text>
                <Text style={{textAlign:'center',fontFamily:'Inter-Bold',color:'#101540',fontSize:17}}>voulez-vous préparer son bon de livraison ?</Text>
              </View>
              <View style={{justifyContent:'space-around',flexDirection:'row',marginTop:20}}>
                <Pressable onPress={closeModalSucces}
                style={{backgroundColor:'#FF3638', padding:8, width:90,alignItems:'center',borderRadius:20}}>
                  <Text style={{fontFamily:'Inter-Bold', color:'#101540'}}>plus tard</Text>
                </Pressable>
                <Pressable onPress={creerBonLivraison}
                style={{backgroundColor:'#37CD3A', padding:8, width:65,alignItems:'center',borderRadius:20}}>
                  <Text style={{fontFamily:'Inter-Bold', color:'#101540'}}>OK</Text>
                </Pressable>
              </View>
            
          </View>
        </View>
      </TouchableWithoutFeedback>

    </Modal>        

    </>
  )
}

const styles = StyleSheet.create({
  clock:{
    fontSize:30,
    position:'absolute',
    left: 350 ,
    top: 35 ,
  },
  creer:{
    alignItems:'center',
    padding: 20,
    margin: 20,
    backgroundColor:'#BA68C8',
    borderRadius: 20
  },
  input:{
    borderWidth: 1, 
    margin: 20,
    borderRadius: 15,
    borderColor : 'gray',
    padding: 15,
    fontSize: 20
  },
  modal:{
    flexDirection:'column-reverse',
    flex: 1,
    backgroundColor:'#00000060',
  },
  modalstyle:{
    backgroundColor: '#ffff',
    width: '100%' ,
    height: '80%' ,
    borderTopRightRadius : 30,
    borderTopLeftRadius : 30,
  },
  screen:{
    backgroundColor: 'white',
    flex: 1,
  },
  add:{
    backgroundColor: '#BA68C8',
    padding: 15,
    borderRadius: 20,
    margin: 15,
    alignItems: 'center',
  },
  icon:{
    color:'white',
    fontSize: 20,
  },
  product_box:{
    borderWidth: 1 ,
    borderColor:'lightgray',
    backgroundColor:'white',
    padding: 10,
    paddingRight: 18,
    paddingLeft: 18,
    justifyContent:'space-between',
    flexDirection:'row'
  },
  product_box_red:{
    borderWidth: 1 ,
    borderColor:'lightgray',
    backgroundColor:'#d65c5c',
    padding: 10,
    paddingRight: 18,
    paddingLeft: 18,
    justifyContent:'space-between',
    flexDirection:'row'
  },
  product_box_yellow:{
    borderWidth: 1 ,
    borderColor:'lightgray',
    backgroundColor:'#d4d65c',
    padding: 10,
    paddingRight: 18,
    paddingLeft: 18,
    justifyContent:'space-between',
    flexDirection:'row'
  },
  modalshow:{
    justifyContent:'flex-end',
    flex: 1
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
  inputBox:{
    borderWidth: 1 ,
    borderColor:'lightgray',
    borderRadius: 10,
    padding: 15,
    color:'black',
    fontWeight: '600',
    width:'49%'
  },
  inputBlock:{
    flexDirection:'row',
    gap: 5,
    width:'100%'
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
  title2:{
    color: '#222B45',
    fontFamily: 'Inter-Bold',
    fontSize: 23
  } ,
})

