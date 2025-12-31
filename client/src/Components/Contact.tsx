const Contact = ()=>{
    return (
        <section className="contact-section bg-black" id="contact">
        <div className="container px-4 px-lg-5">
          <div className="row gx-4 gx-lg-5">
            <div className="col-md-4 mb-3 mb-md-0">
              <div className="card py-4 h-100">
                <div className="card-body text-center">
                  <i className="fas fa-map-marked-alt text-primary mb-2"></i>
                  <h4 className="text-uppercase m-0">Address</h4>
                  <hr className="my-4 mx-auto" />
                  <div className="small text-black-50">123 Sesame st, Orlando FL</div>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3 mb-md-0">
              <div className="card py-4 h-100 w-200">
                <div className="card-body text-center">
                  <i className="fas fa-envelope text-primary mb-2"></i>
                  <h4 className="text-uppercase m-0">Email</h4>
                  <hr className="my-4 mx-auto" />
                  <div className="small text-black-50"><a href="mailto:me@joshhensley.com">me@joshhensley.com</a></div>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3 mb-md-0">
              <div className="card py-4 h-100">
                <div className="card-body text-center">
                  <i className="fas fa-mobile-alt text-primary mb-2"></i>
                  <h4 className="text-uppercase m-0">Phone</h4>
                  <hr className="my-4 mx-auto" />
                  <div className="small text-black-50">+1 (555) 902-8832</div>
                </div>
              </div>
            </div>
          </div>
          <div className="social d-flex justify-content-center">
            <a className="mx-2" href="https://www.facebook.com/people/Josh-Hensley/61561529993652/"><i className="fa-br/ands fa-facebook"></i></a>
            <a className="mx-2" href="https://instagram.com/joshua.hensley.actor"><i className="fa-br/ands fa-instagram"></i></a>
            <a className="mx-2" href="https://www.imdb.com/name/nm7616297/?ref_=nv_sr_srsg_1_tt_1_nm_7_q_Josh%2520Hensley"><i className="fa-br/ands fa-imdb"></i></a>
          </div>
        </div>
      </section>
    )
}

export default Contact