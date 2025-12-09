import { companyprofile } from "../Data"

const Footercomponent=()=>{

    return(

        <>
    
<footer className="bg-light text-dark py-5  ">
  <div className="container">
    <div className="row align-items-center" >
 
      <div className="col-12 col-md-4 mb-4 mb-md-0 d-flex align-items-center">
        <img src={companyprofile.logo} alt="Company Logo" style={{height: "50px" ,marginRight: "15px"}}/>
        <h5 className="mb-0">{companyprofile.name}</h5>
      </div>

   
      <div className="col-12 col-md-8">
        <ul className="list-unstyled mb-0">
          <li>Email: {companyprofile.email}</li>
          <li>Phone: <a href="tel:+1234567890" className="text-dark text-decoration-none">{companyprofile.phone}</a></li>
        </ul>
      </div>
    </div>


    <div className="row mt-4">
      <div className="col text-center">
        <small>© 2025 Blackhawk. All rights reserved.</small>
      </div>
    </div>
  </div>
</footer>

        </>
    )
}

export default Footercomponent