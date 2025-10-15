


export function CreateContact() {
    return (
        <div className="container">
            <h2 className="text-center ">Ajouter un contact</h2>
            <form className="row g-3 needs-validation">
                <div className="col-md-8">
                    <label htmlFor="validationCustom01" className="form-label">First name</label>
                    <input type="text" className="form-control" id="validationCustom01" placeholder="First name" required />
                    <div className="valid-feedback">
                        Looks good!
                    </div>
                </div>
                <div className="col-md-8">
                    <label htmlFor="validationCustom02" className="form-label">Last name</label>
                    <input type="text" className="form-control" id="validationCustom02" placeholder="Last name" required />
                    <div className="valid-feedback">
                        Looks good!
                    </div>
                </div>
                <div className="col-md-8">
                    <label htmlFor="validationCustomUsername" className="form-label">email</label>
                    <div className="input-group has-validation">
                        <input type="text" className="form-control" id="validationCustomUsername" placeholder="email" required />
                        <div className="invalid-feedback">
                            Please choose a username.
                        </div>
                    </div>
                </div>
                <div className="col-md-8">
                    <label htmlFor="validationCustom03" className="form-label">Phone</label>
                    <input type="tel" className="form-control" id="validationCustom03" placeholder="+224 621 00 00 00" required />
                    <div className="invalid-feedback">
                        Please provide a valid city.
                    </div>
                </div>
                
                <div className="col-md-6">
                    <button className="btn btn-primary" type="submit">Valider</button>
                </div>
                <div className="col-md-6">
                    <button className="btn btn-primary" type="submit">Annuler</button>
                </div>
            </form>
        </div>
    );
}

export default CreateContact