import React from 'react';

function NotFound() {
    return (
        <div className='align-items-center d-flex flex-column mt-5 mb-4'>
            <h1 className='mb-3 mt-4'><i className="fa-solid fa-triangle-exclamation"></i> 
                404 - Page Not Found</h1>

            <p className='mb-2 mt-2'>The page you are looking for does not exist.</p>

            <button className='btn btn-primary mt-5 mb-5' onClick={() => window.location.href = '/'}>Go to Home Page</button>

        </div>
    );
}

export default NotFound;