import { useEffect } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { ContactCard } from "../components/ContactCard";


export const Contact = () => {


    const { store, dispatch } = useGlobalReducer();


    const agenda = "gabriela95";



    const getContacts = async () => {


        try {


            const response = await fetch(

                `https://playground.4geeks.com/contact/agendas/${agenda}`

            );


            const data = await response.json();



            console.log("Respuesta de la API:", data);



            dispatch({

                type:"set_contacts",

                payload:data.contacts || []

            });



        } catch(error){

            console.log(error);

        }


    };



    useEffect(()=>{

        getContacts();

    },[]);



    return (

        <div className="container mt-5">


            <h1 className="text-center mb-4">

                📇 Mi Agenda de Contactos

            </h1>



            <div className="row">


                {
                    store.contacts.map((contact)=>(


                        <div

                        className="col-md-4 mb-4"

                        key={contact.id}

                        >

                            <ContactCard

                            contact={contact}

                            />


                        </div>


                    ))
                }


            </div>


        </div>

    );

};