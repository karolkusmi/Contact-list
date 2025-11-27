
import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { useNavigate } from "react-router-dom";	
import { useState } from "react";
import { ContactList } from "../components/ContactList.jsx";
import { AddContact } from "./AddContact.jsx";

export const Home = () => {

  const {store, dispatch} =useGlobalReducer()
  const [showAddContact, setShowAddContact] = useState(false);
  const [editingContact, setEditingContact] = useState(null);

	  const navigate = useNavigate();

	
	const handleEdit = (contact) => {
		setEditingContact(contact);
		setShowAddContact(true);
	}	


	const  handleBack = () => {
		setEditingContact(null);
		setShowAddContact(false);
	}	
	
	
	
	
	
	  return (
		<div className=" mt-2">
			{!showAddContact ? (
        <>
          <div className="d-flex justify-content-end">
            <button
              className="btn btn-success me-4"
              onClick={() => setShowAddContact(true)}
            >
              Añadir nuevo contacto 
            </button>
          </div>
          <ContactList contacts={store.contacts} dispatch={dispatch} onEdit={handleEdit} />
        </>
      ) : (
        <AddContact 
          dispatch={dispatch} 
          onBack={handleBack} 
		  editingContact={editingContact}
        />
      )}
    </div>
  );
};

export default Home;