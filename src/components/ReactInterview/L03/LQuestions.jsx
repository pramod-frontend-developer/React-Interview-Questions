import React from 'react'


const LQuestions = () => { 
  return (
    <>
    
        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q1. What is a Component in React?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>A component is a reusable and independent piece of UI. It can be functional or class-based.</div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>Component React का reusable और independent हिस्सा होता है जो UI बनाता है। यह Functional या Class-based हो सकता है।</div>
        </div>

        {/* ===========end============ */}
       
        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q2. Difference between Functional and Class Component?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              Functional Components are simple JavaScript functions that use Hooks (like useState, useEffect) to manage state and lifecycle.  
              Class Components use ES6 classes, manage state using this.state, and use lifecycle methods like componentDidMount.
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              Functional Component hooks का use करता है, जबकि Class Component में this.state और lifecycle methods का use होता है।
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q3. What is Component Reusability?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>It means using the same component multiple times with different data or props.</div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>एक ही component को अलग-अलग data या props के साथ कई बार उपयोग करना।</div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q4. What is Component Composition?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>It is the process of combining multiple smaller components to form a larger one.</div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>कई छोटे components को जोड़कर एक बड़ा UI बनाना Composition कहलाता है।</div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q5. What is Props Drilling?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>When data is passed from a parent component to deeply nested child components through props.</div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>जब parent से data कई child components के माध्यम से नीचे तक भेजा जाता है, उसे Props Drilling कहते हैं।</div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q6. Why should component names start with a capital letter?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>Because React treats lowercase tags as HTML elements and uppercase as custom components.</div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>React lowercase tags को HTML elements और uppercase tags को custom components मानता है।</div>
        </div>

        {/* ===========end============ */}

    </>
  )
}

export default LQuestions








// const LQuestions = () => {
//   return (
//     <>
    
//         <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
//             <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q1. </div>
//             <div className='h5'>Ans (English):</div>
//             <div style={{color:'red', fontWeight:'bolder'}}> English</div>
            
//             <div className='h5'>Ans (Hindi):</div>
//             <div style={{color:'blue', fontWeight:'bolder'}}> Hindi</div>
//         </div>

//         {/* ===========end============ */}
       
        
//     </>
//   )
// }

// export default LQuestions