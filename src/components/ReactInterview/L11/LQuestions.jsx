import React from 'react'

const LQuestions = () => { 
  return (
    <>
    
        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q1. What is the Context API in React?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              Context API is a way to manage global data and avoid props drilling by sharing values between components directly.
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              Context API React में global data को manage करने का तरीका है जिससे हम props drilling से बचते हैं और components में data सीधे share कर सकते हैं।
            </div>
        </div>

        {/* ===========end============ */}
       
        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q2. What problem does Context API solve?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              It solves the problem of passing data through multiple nested components (props drilling).
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              यह props drilling की समस्या को हल करता है, जिसमें data को कई components में manually pass करना पड़ता है।
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q3. What are Provider and Consumer?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              Provider makes data available to all child components, while Consumer accesses that data.
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              Provider data को पूरे component tree में उपलब्ध कराता है और Consumer उस data को access करता है।
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q4. What is the use of useContext() Hook?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              useContext() is used to consume context data easily without using Consumer component.
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              useContext() का उपयोग context data को आसान तरीके से access करने के लिए किया जाता है, Consumer की ज़रूरत नहीं होती।
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q5. Can Context API replace Redux?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              For small and medium apps — yes, Context API can replace Redux.  
              But for large-scale apps — Redux is better due to middleware and dev tools.
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              छोटे और मध्यम apps के लिए Context API Redux को replace कर सकती है,  
              लेकिन बड़े apps के लिए Redux ज़्यादा powerful और scalable है।
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q6. What is Global State in React?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              Global State is data that is accessible from anywhere in the application.
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              Global State वह data होता है जो पूरे application में कहीं से भी access किया जा सकता है।
            </div>
        </div>

        {/* ===========end============ */}

    </>
  )
}

export default LQuestions
