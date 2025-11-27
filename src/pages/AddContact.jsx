import { ContactList } from "../components/ContactList.jsx";

import React, { useState, useEffect } from "react";


export const AddContact = ({dispatch, onBack, editingContact}) => {

    const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    photo: ''
  });

    useEffect(() => {
    if (editingContact) {
      setFormData(editingContact);
    }
    }, [editingContact]);



  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.phone && formData.email) {
        if (editingContact) {
            dispatch.updateContact(formData);
        } else {
            dispatch.addContact(formData);
        }

      setFormData({
        name: '',
        phone: '',
        email: '',
        address: '',
        photo: ''
      });
      onBack();
    }
  };



    return (
        
            <div className="container mt-4">
      <h2 className="mb-4">
        {editingContact ? 'Editar Contacto' : 'Añadir Nuevo Contacto'}
        </h2>
      <form onSubmit={handleSubmit} className="card p-4">
        <div className="mb-3">
          <label className="form-label">Nombre Completo *</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">URL de la Foto</label>
          <input
            type="url"
            className="form-control"
            name="photo"
            value={formData.photo}
            onChange={handleChange}
            placeholder="https://ejemplo.com/foto.jpg"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Teléfono *</label>
          <input
            type="tel"
            className="form-control"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email *</label>
          <input
            type="email"
            className="form-control"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Dirección</label>
          <input
            type="text"
            className="form-control"
            name="address"
            value={formData.address}
            onChange={handleChange}
          />
        </div>

        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-primary">
            {editingContact ? 'Guardar Cambios' : 'Añadir Contacto'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onBack}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
 
      );

};

