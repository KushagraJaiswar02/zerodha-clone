import React from 'react';

function People() {
    return (
        <div className="container text-center p-5">
            <h3 className="mb-5" style={{ opacity: 0.8 }}>People</h3>

            <div className="row d-flex align-items-center justify-content-center gap-2">

                <div className="col-md-4 text-center">
                    <img
                        src="media/images/nithin-kamath.jpg"
                        alt="Nithin Kamath"
                        className="img-fluid"
                        style={{ borderRadius: "50%", maxWidth: "300px" }}
                    />
                    <h5 className="mt-3">Nithin Kamath</h5>
                    <p style={{ fontSize: "14px" }}>Founder & CEO</p>
                </div>

                <div className="col-md-6 text-start" style={{ fontSize: "17px" }}>
                    Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles
                    he faced during his decade long stint as a trader. Today, Zerodha has
                    changed the landscape of the Indian broking industry.
                    <br /><br />

                    He is a member of the SEBI Secondary Market Advisory Committee (SMAC)
                    and the Market Data Advisory Committee (MDAC).
                    <br /><br />

                    Playing basketball is his zen.
                    <br /><br />

                    Connect on <a href="#" style={{textDecoration:'none'}}>Homepage</a> / <a href="#" style={{textDecoration:'none'}}>TradingQnA</a> / <a href="#" style={{textDecoration:'none'}}>Twitter</a>
                </div>

                <div className='row mb-5' style={{marginTop:'100px'}}>

                    <div className="col-md-4 mb-5 text-center">
                        <img
                            src="media/images/Nikhil.jpg"
                            alt="Nikhil Kamath"
                            className="img-fluid"
                            style={{ borderRadius: "50%", maxWidth: "230px" }}
                        />
                        <h5 className="mt-3">Nikhil Kamath</h5>
                        <p style={{ fontSize: "14px" }}>Co-founder & CIO</p>
                    </div>
                    
                    <div className="col-md-4 text-center">
                        <img
                            src="media/images/Kailash.jpg"
                            alt="Nikhil Kamath"
                            className="img-fluid"
                            style={{ borderRadius: "50%", maxWidth: "230px" }}
                        />
                        <h5 className="mt-3">Dr. Kailash Nadh</h5>
                        <p style={{ fontSize: "14px" }}>CTO</p>
                    </div>

                    <div className="col-md-4 text-center">
                        <img
                            src="media/images/Venu.jpg"
                            alt="Venu Srinivasan"
                            className="img-fluid"
                            style={{ borderRadius: "50%", maxWidth: "230px" }}
                        />
                        <h5 className="mt-3">Venu Srinivasan</h5>
                        <p style={{ fontSize: "14px" }}>COO</p>
                    </div>

                    <div className="col-md-4 mb-5 text-center">
                        <img
                            src="media/images/Hanan.jpg"
                            alt="Hanan Delvi"
                            className="img-fluid"
                            style={{ borderRadius: "50%", maxWidth: "230px" }}
                        />
                        <h5 className="mt-3">Hanan Delvi</h5>
                        <p style={{ fontSize: "14px" }}>CCO</p>
                    </div>

                    <div className="col-md-4 text-center">
                        <img
                            src="media/images/Seema.jpg"
                            alt="Seema Patil"
                            className="img-fluid"
                            style={{ borderRadius: "50%", maxWidth: "230px" }}
                        />
                        <h5 className="mt-3">Seema Patil</h5>
                        <p style={{ fontSize: "14px" }}>Director</p>
                    </div>

                    <div className="col-md-4 text-center">
                        <img
                            src="media/images/Karthik.jpg"
                            alt="Karthik Rangappa"
                            className="img-fluid"
                            style={{ borderRadius: "50%", maxWidth: "230px" }}
                        />
                        <h5 className="mt-3">Karthik Rangappa</h5>
                        <p style={{ fontSize: "14px" }}>Chief of Education</p>
                    </div>

                    <div className="col-md-4 text-center">
                        <img
                            src="media/images/Austin.jpg"
                            alt="Austin"
                            className="img-fluid"
                            style={{ borderRadius: "50%", maxWidth: "230px" }}
                        />
                        <h5 className="mt-3">Austin Prakesh</h5>
                        <p style={{ fontSize: "14px" }}>Director Strategy</p>
                    </div>

                </div>

            </div>
        </div>

    );
}

export default People;