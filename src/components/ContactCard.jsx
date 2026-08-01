import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";


export const ContactCard = ({ contact }) => {


    const { dispatch } = useGlobalReducer();

    const navigate = useNavigate();



    const deleteContact = async () => {


        const confirmDelete = window.confirm(
            `¿Deseas eliminar a ${contact.name}?`
        );


        if (!confirmDelete) {

            return;

        }



        try {


            const response = await fetch(

                `https://playground.4geeks.com/contact/agendas/gabriela95/contacts/${contact.id}`,

                {

                    method:"DELETE"

                }

            );



            if(response.ok){


                dispatch({

                    type:"delete_contact",

                    payload:contact.id

                });


            }



        } catch(error){


            console.log(
                "Error eliminando contacto:",
                error
            );


        }


    };





    const editContact = () => {


        dispatch({

            type:"set_selected_contact",

            payload:contact

        });


        navigate("/add-contact");


    };





    const initials = contact.name

        ? contact.name
            .split(" ")
            .map(word => word[0])
            .join("")
            .slice(0,2)
            .toUpperCase()

        : "??";





    return (


        <div className="card shadow h-100 contact-card">


            <div className="card-body text-center">



                {
                    contact.image ?


                    (

                        <img

                            src={contact.image}

                            alt={contact.name}

                            className="rounded-circle mb-3"

                            width="120"

                            height="120"

                            style={{
                                objectFit:"cover"
                            }}

                        />

                    )


                    :

                    (

                        <div

                            className="rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center"

                            style={{

                                width:"120px",

                                height:"120px",

                                background:"#e9ecef",

                                fontSize:"40px",

                                fontWeight:"bold"

                            }}

                        >

                            {initials}

                        </div>

                    )

                }





                <h4 className="fw-bold">

                    {contact.name}

                </h4>



                <p className="text-muted mb-1">

                    📧 {contact.email}

                </p>



                <p className="text-muted mb-1">

                    📞 {contact.phone}

                </p>



                <p className="text-muted">

                    📍 {contact.address}

                </p>





                <div className="d-flex justify-content-center gap-2 mt-3">


                    <button

                        className="btn btn-primary"

                        onClick={editContact}

                    >

                        ✏️ Editar

                    </button>




                    <button

                        className="btn btn-danger"

                        onClick={deleteContact}

                    >

                        🗑️ Eliminar

                    </button>


                </div>



            </div>


        </div>


    );

};