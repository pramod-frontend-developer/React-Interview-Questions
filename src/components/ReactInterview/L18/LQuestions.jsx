import React from 'react'

const LQuestions = () => {
  return (
    <>
    
        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3'>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>
              Q1. What is an Error Boundary in React?
            </div>

            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              An Error Boundary is a React component that catches JavaScript errors
              anywhere in its child component tree and displays a fallback UI.
            </div>

            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              Error Boundary एक ऐसा component है जो अपने child components में आने वाले
              JavaScript errors को पकड़ लेता है और fallback UI दिखाता है।
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3'>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>
              Q2. Can functional components be Error Boundaries?
            </div>

            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              No, only class components can be Error Boundaries because they use lifecycle
              methods like componentDidCatch.
              <br />
              React 18 allows hook-based alternatives via third-party libraries.
            </div>

            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              नहीं, Error Boundaries केवल class components में बनाए जा सकते हैं
              क्योंकि ये lifecycle methods का उपयोग करते हैं।
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3'>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>
              Q3. How do you handle async errors in React?
            </div>

            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              By using try...catch blocks inside async/await functions
              or by handling errors using .catch() in Promises.
            </div>

            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              Async errors को try...catch block के अंदर handle किया जाता है
              या Promise के .catch() method से।
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3'>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>
              Q4. What are React DevTools used for?
            </div>

            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              React DevTools are used to inspect components, check props and state,
              debug performance, and detect unnecessary re-renders.
            </div>

            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              React DevTools से components inspect किए जाते हैं,
              props/state देखे जाते हैं और performance issues debug होते हैं।
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3'>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>
              Q5. Difference between componentDidCatch and getDerivedStateFromError?
            </div>

            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              getDerivedStateFromError updates the UI state after an error occurs,
              while componentDidCatch is used to log error details.
            </div>

            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              getDerivedStateFromError error आने पर UI को update करता है,
              जबकि componentDidCatch error की details log करने के लिए use होता है।
            </div>
        </div>

        {/* ===========end============ */}

    </>
  )
}

export default LQuestions
