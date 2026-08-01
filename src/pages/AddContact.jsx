import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";


export const AddContact = () => {


    const { store, dispatch } = useGlobalReducer();

    const navigate = useNavigate();



    const [contact, setContact] = useState({

        name: "",
        email: "",
        phone: "",
        address: "",
        image: ""

    });



    useEffect(() => {


        if (store.selectedContact) {


            setContact(store.selectedContact);


        }


    }, [store.selectedContact]);





    const handleChange = (e) => {


        setContact({

            ...contact,

            [e.target.name]: e.target.value

        });


    };





    const handleSubmit = async (e) => {


        e.preventDefault();



        try {


            let response;

            let data;



            // EDITAR CONTACTO
            if (store.selectedContact) {


                response = await fetch(

                    `https://playground.4geeks.com/contact/agendas/gabriela95/contacts/${contact.id}`,

                    {

                        method: "PUT",

                        headers: {

                            "Content-Type": "application/json"

                        },

                        body: JSON.stringify(contact)

                    }

                );



                data = await response.json();



                dispatch({

                    type: "update_contact",

                    payload: {

                        ...data,

                        image: contact.image

                    }

                });



            } 


            // CREAR CONTACTO
            else {


                response = await fetch(

                    "https://playground.4geeks.com/contact/agendas/gabriela95/contacts",

                    {

                        method: "POST",

                        headers: {

                            "Content-Type": "application/json"

                        },

                        body: JSON.stringify(contact)

                    }

                );



                data = await response.json();



                console.log("Contacto creado:", data);



                dispatch({

                    type: "add_contact",

                    payload: {

                        ...data,

                        image: contact.image

                    }

                });



            }




            dispatch({

                type: "set_selected_contact",

                payload: null

            });



            navigate("/");




        } catch(error) {


            console.log(
                "Error guardando contacto:",
                error
            );


        }


    };





    return (


        <div className="container mt-5">


            <div className="card shadow p-4">


                <h1 className="text-center mb-4">


                    {

                    store.selectedContact

                    ? "✏️ Editar Contacto"

                    : "➕ Nuevo Contacto"

                    }


                </h1>




                <form onSubmit={handleSubmit}>



                    <label className="form-label">
                        Nombre
                    </label>


                    <input

                        className="form-control mb-3"

                        name="name"

                        placeholder="Nombre completo"

                        value={contact.name}

                        onChange={handleChange}

                        required

                    />




                    <label className="form-label">
                        Email
                    </label>


                    <input

                        className="form-control mb-3"

                        name="email"

                        placeholder="Correo electrónico"

                        value={contact.email}

                        onChange={handleChange}

                        required

                    />




                    <label className="form-label">
                        Teléfono
                    </label>


                    <input

                        className="form-control mb-3"

                        name="phone"

                        placeholder="Número telefónico"

                        value={contact.phone}

                        onChange={handleChange}

                    />




                    <label className="form-label">
                        Dirección
                    </label>


                    <input

                        className="form-control mb-3"

                        name="address"

                        placeholder="Dirección"

                        value={contact.address}

                        onChange={handleChange}

                    />




                    <label className="form-label">
                        Foto de perfil (URL)
                    </label>


                    <input

                        className="form-control mb-3"

                        name="image"

                        placeholder="https://ejemplo.com/foto.jpg"

                        value={contact.image}

                        onChange={handleChange}

                    />




                    {
                        contact.image && (

                            <div className="text-center mb-3">


                                <img

                                    src={contact.image}

                                    alt="Vista previa"

                                    className="rounded-circle"

                                    width="120"

                                    height="120"

                                    style={{
                                        objectFit:"cover"
                                    }}

                                />


                            </div>

                        )

                    }




                    <button

                        className="btn btn-success w-100"

                        type="submit"

                    >

                        Guardar Contacto

                    </button>



                </form>


            </div>


        </div>


    );

};