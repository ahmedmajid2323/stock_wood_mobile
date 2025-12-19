import { createContext, useState } from "react";

const GlobalStateLivraison = createContext({
    information_livreur: {},
    setIformation_livreur : ()=>{},
    information_client: {},
    setInformation_client : ()=>{},
    information_livraison: {},
    setInformation_livraison : ()=>{},
    Inf_produit_commande: [],
    setInf_produit_commande: ()=>{} ,
    produit: [],
    setProduit: ()=>{},
    id_commande: '',
    setId_commande: ()=>{},
    edit:[],
    setEdit:()=>{},
    message_succes: '',
    setMessage_succes: ()=>{}
});

const LivraisonProvider = ({ children }) => {

    const [information_livreur , setIformation_livreur] = useState({})
    const [information_client , setInformation_client] = useState({})
    const [id_commande , setId_commande] = useState('')
    const [Inf_produit_commande , setInf_produit_commande] = useState([{
        nom:'',
        ref:'',
        quantité:0,
        MT:0,
        TVA:19
    }])
    const [produit , setProduit] = useState([{}])
    const [information_livraison , setInformation_livraison] = useState({})
    const [message_succes , setMessage_succes] = useState('')
    const [edit , setEdit] = useState([])

    return(

        <GlobalStateLivraison.Provider value={{
            information_livreur,
            setIformation_livreur,
            information_client,
            setInformation_client,
            produit,
            setProduit,
            information_livraison,
            setInformation_livraison,
            Inf_produit_commande,
            setInf_produit_commande,
            id_commande,
            setId_commande,
            setMessage_succes,
            message_succes,
            edit,
            setEdit
        }}>

            {children}

        </GlobalStateLivraison.Provider>

    )

}

export { LivraisonProvider , GlobalStateLivraison };