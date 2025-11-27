import { useState } from "react";

const useGlobalReducer = () => {
      const [contacts, setContacts] = useState([
        {
            id: 1,
            name: "Juan Pérez",
            phone: "+34 600 123 456",
            email: "juan.perez@email.com",
            address: "Calle Mayor 10, Madrid",
            photo: "https://randomuser.me/api/portraits/men/1.jpg"
        },
        {
            id: 2,
            name: "María García",
            phone: "+34 611 234 567",
            email: "maria.garcia@email.com",
            address: "Avenida Libertad 25, Barcelona",
            photo: "https://randomuser.me/api/portraits/women/2.jpg"
        },
        {
            id: 3,
            name: "Carlos López",
            phone: "+34 622 345 678",
            email: "carlos.lopez@email.com",
            address: "Plaza España 5, Valencia",
            photo: "https://randomuser.me/api/portraits/men/3.jpg"
        }
    ]);



    const addContact = (contact) => {
        setContacts([...contacts, {...contact, id: Date.now()}]);
    };

    const deleteContact = (id) => { 
        setContacts(contacts.filter(c => c.id !== id));    
    };

    const updateContact = (updatedContact) => {
        setContacts(contacts.map(c => c.id === updatedContact.id ? updatedContact : c));
    };

    return {
        store: {contacts},
        dispatch: { addContact, deleteContact, updateContact }
    };
};

export default useGlobalReducer;