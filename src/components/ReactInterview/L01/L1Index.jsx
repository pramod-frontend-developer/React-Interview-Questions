import React from 'react'
import L1Questions from './L1Questions'

const L1Index = () => {
    return (
        <>


            <div className=' p-1'>
                <div style={{borderRadius:'20px'}} className='h1 text-bg-success m-2 p-2'> Chapter 1: Introduction to React.js</div>
                <div style={{borderRadius:'20px'}} className='h2 text-bg-danger m-2 p-2'> ---{'>'}  Interview Questions (with Answers)</div>
                <L1Questions />

            </div>
        </>

    )
}

export default L1Index