import React from 'react';

function Education() {
    return ( <>
        <div className='container py-5'>

            <div className='row align-items-center py-5'>
                
                <div className='col-6 text-center'>

                    <img src='media/images/index-education.svg' alt='education' style={{width:'auto', height:'300px'}}></img>

                </div>

                <div className='col-6' style={{maxWidth:'500px'
                }}>
                    
                    <h3 className='mb-4'>Free and open market education</h3>

                    <p>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>

                    <a href="#" className=" mb-5 mt-5" style={{ textDecoration: "none" }}>Varsity <i className="fa-solid fa-arrow-right ms-1"></i></a>

                    <p className='mt-4 mb-4'>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>

                    <a href="#" className="text-primary" style={{ textDecoration: "none" }}>TradingQ&A <i className="fa-solid fa-arrow-right ms-1"></i></a>

                </div>

            </div>

        </div>
     </>);
}

export default Education;