import React from "react";


export const ContactList = ({contacts, dispatch, onEdit}) => {


    return (
   <div className="container mt-3">
      <h2 className="mb-4">Lista de Contactos</h2>
      {contacts.length === 0 ? (
        <div className="alert alert-info">
          No hay contactos todavía. Haz clic en "Añadir nuevo contacto" para añadir uno.
        </div>
      ) : (
        <div className="row g-3">
          {contacts.map((contact) => (
            <div key={contact.id} className="col-12">
              <div className="card shadow-sm">
                <div className="card-body d-flex align-items-center">
                  <div className="me-3">
                    {contact.photo ? (
                      <img
                        src={contact.photo}
                        alt={contact.name}
                        className="rounded-circle"
                        style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/80/6c757d/ffffff?text=Foto';
                        }}
                      />
                    ) : (
                      <div
                        className="rounded-circle bg-secondary d-flex align-items-center justify-content-center text-white fs-2"
                        style={{ width: '80px', height: '80px' }}
                      >
                        {contact.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>
                  <div className="flex-grow-1">
                    <h5 className="mb-2 fw-bold">{contact.name}</h5>
                    <p className="mb-1 text-muted">
                      📞 {contact.phone}
                    </p>
                    <p className="mb-1 text-muted">
                      ✉️ {contact.email}
                    </p>
                    {contact.address && (
                      <p className="mb-0 text-muted">
                        📍 {contact.address}
                      </p>
                    )}
                  </div>
                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-warning btn-sm"
                      onClick={() => onEdit(contact)}
                    >
                      ✏️ Editar
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => dispatch.deleteContact(contact.id)}
                    >
                      🗑️ Eliminar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};