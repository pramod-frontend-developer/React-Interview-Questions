import React from 'react'

const LQuestions = () => { 
  return (
    <>
    
        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q1. What are Synthetic Events in React?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>Synthetic Events are React’s cross-browser wrapper around native events that ensure consistency and performance.</div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>Synthetic Events React का system है जो हर browser में event को एक जैसे तरीके से handle करता है।</div>
        </div>

        {/* ===========end============ */}
       
        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q2. How do you pass parameters to an event handler in React?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              By using an arrow function inside the event attribute. <br/>
              Example: <br/>
              {"<button onClick={() => sayHello(\"John\")}>Click</button>"}
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              Arrow function का use करके parameter पास करते हैं। <br/>
              जैसे: <br/>
              {"<button onClick={() => sayHello(\"John\")}>Click</button>"}
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q3. What is the difference between onClick in HTML and React?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              In HTML: onclick="handleClick()" <br/>
              In React: onClick={"{handleClick}"} <br/>
              React uses camelCase and passes function reference, not string.
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              HTML में event lowercase में होता है (onclick), React में CamelCase (onClick) और function को {"{}"} में reference के रूप में पास किया जाता है।
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q4. Why do we use e.preventDefault() in React forms?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>To prevent the page from reloading after form submission.</div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>Form submit होने पर page reload न हो, इसलिए हम e.preventDefault() का उपयोग करते हैं।</div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q5. What is Event Binding and why is it needed in Class Components?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>Event Binding connects the event handler with the correct this context inside a class component.</div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>Event Binding से class component में this keyword सही object को refer करता है।</div>
        </div>

        {/* ===========end============ */}

    </>
  )
}

export default LQuestions
