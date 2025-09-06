import React, { useState } from 'react'

function FormUtilis({ FormHeading }) {

    const [value, setValue] = useState('Enter Your Name');

      const [totalCount, setTotalCount] = useState('Enter Your Name'.length);
    function handleChange(e) {
        setValue(e.target.value);
        setTotalCount(value.length);
    }
    const handleClick = () => {
        console.log(value.length);
        // setTotalCount(value.length);
    }
    return (
        <React.Fragment>
            <div className="container mt-5 mx-5">
                <div claclassNamess="mb-3">
                    <label for="comment" class="form-label">{FormHeading}</label>
                    <textarea value={value} onChange={handleChange} class="form-control" id="comment" rows="5"></textarea>
                </div>
                <button onClick={handleClick} className='btn btn-primary mt-3'>Check</button>
            </div>
            <div className="totalcount mt-2 ms-5">
                <span>Total Cont of :  {totalCount}</span>
                
            </div>
        </React.Fragment>
    )
}

export default FormUtilis
