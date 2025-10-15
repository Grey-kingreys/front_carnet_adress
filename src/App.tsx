import { CreateContact } from '../components/pages/createContact'
import { AllContacts } from '../components/pages/AllContacts'
import { Single } from '../components/pages/singleContac'
import { createBrowserRouter, Link,  RouterProvider, Outlet, useRouteError } from 'react-router-dom'


// Ajouter un composant de chargement
function LoadingFallback() {
  return (
    <div className="container text-center">
      <div className="spinner-border" role="status">
        <span className="visually-hidden">Chargement...</span>
      </div>
      <p>Chargement en cours...</p>
    </div>
  );
}


const router = createBrowserRouter([
  {
    path: '/',
    element: <Root/>,
    errorElement: <ErrorPage/>,
    hydrateFallbackElement: <LoadingFallback/>,
    children: [
      {
        path: 'acceuil',
        element: <h1>Acceuil</h1>
      },
      {
        path: 'contact/create',
        element: <CreateContact />,
      },
      {
        path: 'contacts',
        children: [
          {
            path: '',
            element: <AllContacts />,
            loader: () => fetch('http://localhost:3000/contacts/all').then(res => res.json()), // ← AJOUT ICI

          },
          {
            path: ':id',
            element: <Single />,
            loader: ({params}) => fetch(`http://localhost:3000/contacts/get/${params.id}`).then(res => res.json()), // ← Optionnel pour Single
            children: [
              {
            //     path: '/edit',
            //     // element: <EditContact />
            //     // loader: ({params}) => fetch(`http://localhost:3000/contacts/update/${params.id}`).then(res => res.json()),
              }
            ]
          }
        ]
      }
    ]
  }
])

      function Root () {
        return <div className='container' >
          <header>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
              <div className="container-fluid">
                <button 
                  className="navbar-toggler" 
                  type="button" data-bs-toggle="collapse" 
                  data-bs-target="#navbarNav" 
                  aria-controls="navbarNav" 
                  aria-expanded="false" 
                  aria-label="Toggle navigation"
                >
                  Barre de navigation
                  </button>
                <button 
                  className="navbar-toggler" 
                  type="button" 
                  data-bs-toggle="collapse" 
                  data-bs-target="#navbarNav" 
                  aria-controls="navbarNav" 
                  aria-expanded="false" 
                  aria-label="Toggle navigation"
                >
                  <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                  <ul className="navbar-nav">
                    <li className="nav-item">
                      <Link className="nav-link active" aria-current="page" to="/acceuil">Acceuil</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/contact/create">Ajouter un contact</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/contacts">Tout mes contacts</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </nav>
          </header>
      <div className="container">
        <Outlet />
      </div>
    </div>
      }

      function ErrorPage () {
          const error = useRouteError()
          console.log(error)
        return <div className="container">
          <h2>Page non trouvée</h2>
          <p>La page que vous cherchez n'existe pas.</p>
          <Link to="/acceuil">Retour à l'accueil</Link>
        </div>
      }

function App() {
  return <RouterProvider router={router} />

}



export default App
