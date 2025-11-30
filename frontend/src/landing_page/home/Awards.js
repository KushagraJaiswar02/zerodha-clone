import React from 'react';

function Awards() {
    return ( 
         <div className='container mt-5 p-4 text-left'>

            <div className='row justify-content-center align-items-center'>

                <div className='col-4 text-left' style={{display:'block'}}>
                    <h2>Trust with Confidence</h2>
                    <div className='mb-4 mt-5'>
                        <h4>Customer-First always</h4>
                        <p>That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India</p>
                    </div>
                    <div className='mb-4 mt-4'>
                        <h4>No spam or gimmicks</h4>
                        <p>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. <a href="https://zerodha.com/about/philosophy" style={{textDecoration: 'none'}}>Our philosophies.</a></p>
                    </div>
                    <div className='mb-4 mt-4'>
                        <h4>The Zerodha universe</h4>
                        <p>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
                    </div>
                    <div className='mb-4 mt-4'>
                        <h4>Do better with money</h4>
                        <p>With initiatives like <a href="https://zerodha.com/about/nudge" style={{textDecoration: 'none'}}>Nudge</a> and <a href="https://zerodha.com/about/kill-switch" style={{textDecoration: 'none'}}>Kill Switch</a>  , we don't just facilitate transactions, but actively help you do better with your money.</p>
                    </div>
                </div>
                <div className='col-6 ml-5 mb-5'>
                    <img src='media/images/ecosystem.png' alt='ecosystem' className='img-fluid' style={{width: "auto", height: "auto", margin: "0 auto"}}/>
                    <div className='text-center mb-5 mt-4'>
                    <a href='https://zerodha.com/products' className='col-6' style={{justifyContent:'center', textDecoration: 'none'}}>Explore our products <i className="fa-solid fa-arrow-right"></i></a>
                    <a href='https://kite.zerodha.com/' className='col-6 p-4' style={{justifyContent:'center', textDecoration: 'none'}}>Try Kite demo <i className="fa-solid fa-arrow-right"></i></a>
                    </div>              
                </div>
                
                <img src='media/images/image.png' alt='awards' className='img-fluid mt-3 mb-5' style={{width: "800px", height: "auto", margin: "0 auto"}}/>
            
            </div>
            
         </div>
         
     );
}

export default Awards;