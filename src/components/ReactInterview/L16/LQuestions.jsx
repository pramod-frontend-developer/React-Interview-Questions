import React from 'react'

const LQuestions = () => { 
  return (
    <>
    
        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q1. What is a Higher-Order Component in React?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              A Higher-Order Component (HOC) is a function that takes a component as input and returns a new component with enhanced behavior.
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              Higher-Order Component (HOC) एक ऐसा function होता है जो किसी component को input के रूप में लेता है और एक नया enhanced component return करता है।
            </div>

            <div className='h5'>Example:</div>
            <div style={{color:'green', fontWeight:'bolder'}}>
              const NewComp = withAuth(OldComp);
            </div>
        </div>

        {/* ===========end============ */}
       
        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q2. Why do we use Higher-Order Components?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              We use HOCs to reuse component logic like authentication, logging, and permission checks without rewriting code.
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              HOC का इस्तेमाल हम common logic (जैसे authentication, logging) को बार-बार लिखने से बचने और reuse करने के लिए करते हैं।
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q3. What is the difference between HOC and Custom Hook?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              HOC wraps around a component to enhance it, while a Custom Hook is used inside a component to reuse logic.
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              HOC component को wrap करता है और नया behavior जोड़ता है, जबकि Custom Hook component के अंदर logic reuse करने के लिए होता है।
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q4. Can HOCs be used with functional components?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              Yes, HOCs can wrap both class and functional components.
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              हाँ, HOC दोनों — class और functional components के साथ use किया जा सकता है।
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q5. Give a real-life example of HOC.</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              For example, withAuth() can check if a user is logged in before showing a protected page.
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              जैसे withAuth() HOC यह check कर सकता है कि user login है या नहीं, और उसी के आधार पर page दिखाता है।
            </div>
        </div>

        {/* ===========end============ */}

    </>
  )
}

export default LQuestions
