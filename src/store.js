export const initialStore = () => {

    return {

        message: null,

        contacts: [],

        selectedContact: null

    }

}



export default function storeReducer(store, action = {}) {


    switch(action.type){


        case "set_contacts":

            return {

                ...store,

                contacts: action.payload

            };



        case "add_contact":

            return {

                ...store,

                contacts:[

                    ...store.contacts,

                    action.payload

                ]

            };



        case "update_contact":

            return {

                ...store,

                contacts: store.contacts.map(

                    contact =>

                    contact.id === action.payload.id

                    ? action.payload

                    : contact

                )

            };



        case "delete_contact":

            return {

                ...store,

                contacts: store.contacts.filter(

                    contact =>

                    contact.id !== action.payload

                )

            };



        case "set_selected_contact":

            return {

                ...store,

                selectedContact: action.payload

            };



        default:

            return store;


    }

}