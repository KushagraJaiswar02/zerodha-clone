import React from 'react';

function HeroSection() {
    return (
        <div className="container">

            <div className='p-3'>
                <div className='mt-4 mb-4 p-5 align-items-center' style={{ width: '55%', height: '40%', display: 'inline-block', marginLeft:'300px', opacity:'0.8' }}>
                    <h4>We pioneered the discount broking model in India.
                        Now, we are breaking ground with our technology.
                    </h4>

                    <hr className='' style={{marginLeft:'-260px',marginTop:'110px', width:'1100px', opacity: 0.1}}/>
                    

                </div>

                <div className='row' style={{marginLeft:'auto', marginRight:'auto', marginTop:'-40px', fontSize:'17px',  display:'flex', justifyContent:'center'}}>

                    <div className='col-6 p-5' style={{width:'40%'}}>
                        We kick-started operations on the 15th of August, 2010 with the goal of breaking all barriers that traders and investors face in India in terms of cost, support, and technology. We named the company Zerodha, a combination of Zero and "Rodha", the Sanskrit word for barrier.
                        <br/><br/>

                        Today, our disruptive pricing models and in-house technology have made us the biggest stock broker in India.
                        <br/><br/>

                        Over 1.6+ crore clients place billions of orders every year through our powerful ecosystem of investment platforms, contributing over 15% of all Indian retail trading volumes.
                    </div>

                    <div className='col-6 p-5' style={{width:'40%'}}>

                        In addition, we run a number of popular open online educational and community initiatives to empower retail traders and investors.
                        <br/><br/>

                        <a href="https://rainmatter.com" style={{textDecoration:'none'}} target="_blank" rel="noopener noreferrer">Rainmatter</a>, our fintech fund and incubator, has invested in several fintech startups with the goal of growing the Indian capital markets.
                        <br/><br/>

                        And yet, we are always up to something new every day. Catch up on the latest updates on our <a href="/blog" style={{textDecoration:'none'}}>blog</a> or see what the media is <a href="/media" style={{textDecoration:'none'}}>saying about us</a> or learn more about our business and product <a href="/philosophies" style={{textDecoration:'none'}}>philosophies</a>.

                    </div>

                </div>

            </div>

        </div>
    );
}

export default HeroSection;