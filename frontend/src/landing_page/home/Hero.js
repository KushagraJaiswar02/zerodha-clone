    import React from 'react';

    function Hero() {
        return ( 
            <div className="container p-5 mb-5">
                <div className='row text-center'>
                    <img src='media/images/landing.png' alt="Hero" className='mb-5 img-fluid' style={{width: "auto", height: "400px", margin: "0 auto"}}/>
                    <h1 className='mt-5' >Invest in everything!</h1>
                    <h5 className='mt-2 mb-5' style={{fontWeight: 'initial'}}>Online platform to invest in stocks , derivatives , mutual funds and more. </h5>
                    <button className='btn btn-primary mt-2 mb-5' style={{width:'20%', height: '50px', margin: '0 auto', borderRadius: '4px', fontSize: '20px'}}>Signup for free</button>
                </div>
            </div>
        );
    }

    export default Hero;