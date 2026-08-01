import {
    createBrowserRouter,
    createRoutesFromElements,
    Route,
} from "react-router-dom";


import { Layout } from "./pages/Layout";
import { Contact } from "./pages/Contact";
import { AddContact } from "./pages/AddContact";



export const router = createBrowserRouter(

    createRoutesFromElements(

        <Route 
            path="/" 
            element={<Layout />} 
            errorElement={<h1>No encontrado</h1>}
        >


            {/* Vista principal: lista de contactos */}
            <Route 
                index 
                element={<Contact />} 
            />


            {/* Vista para agregar contactos */}
            <Route 
                path="/add-contact" 
                element={<AddContact />} 
            />


        </Route>

    )

);