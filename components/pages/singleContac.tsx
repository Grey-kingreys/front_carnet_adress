
import { useLoaderData, Link } from "react-router-dom"

export function Single () {
    const contact = useLoaderData()
    return <div className="card col-md-6 col-lg-4 mb-3" style={{width: '30rem'}}>
        <div className="card-body">
            <h5 className="card-title">
            {contact.firstname} {contact.lastname} 
            </h5>
            <p className="card-text">
                <strong>Email:</strong> {contact.email}
            </p>
            <p className="card-text">
                <strong>Téléphone:</strong> {contact.phone}
            </p>
            <p className="text-muted small">
                ID: {contact._id}
            </p>
            <Link to={`/contacts/${contact._id}/edit`} className="btn btn-primary">Modifier</Link>
            <Link to={`/contacts/${contact._id}/delete`} className="btn btn-danger">Supprimer</Link>
        </div>
    </div>
}