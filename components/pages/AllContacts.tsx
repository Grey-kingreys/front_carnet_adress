import { Link, useLoaderData } from "react-router-dom";

interface Contact {
    _id: string;           // ⭐⭐ CHANGÉ : id → _id ⭐⭐
    firstname: string;     // ⭐⭐ CHANGÉ : name → firstname ⭐⭐  
    lastname: string;      // ⭐⭐ AJOUTÉ ⭐⭐
    email: string;
    phone: string;
    createdAt: string;
    updatedAt: string;
}

export function AllContacts() {
    const contacts = useLoaderData() as Contact[]
    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">Mes contacts</h2>
            
            {contacts.length === 0 ? (
                <div className="alert alert-info text-center">
                    Aucun contact trouvé
                </div>
            ) : (
                <div className="row">
                    {contacts.map((contact) => (
                        <div key={contact._id} className="col-md-6 col-lg-4 mb-3"> 
                            <div className="card">
                                <div className="card-body">
                                    <h5 className="card-title">
                                        {contact.firstname} {contact.lastname} 
                                    </h5>
                                    <Link 
                                        className="btn btn-primary btn-sm"
                                        to={`/contacts/${contact._id}`}
                                    >
                                        Voir détails
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default AllContacts