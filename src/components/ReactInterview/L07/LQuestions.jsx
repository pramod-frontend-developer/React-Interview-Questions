import React from 'react'

const LQuestions = () => { 
  return (
    <>
    
        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q1. What are React Hooks?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>Hooks are functions that let you use React features like state and lifecycle in functional components.</div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>Hooks React के ऐसे functions हैं जो functional components में state और lifecycle use करने देते हैं।</div>
        </div>

        {/* ===========end============ */}
       
        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q2. Difference between useState() and useReducer()?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              useState is used for simple state logic. <br/>
              useReducer is used for complex state logic involving multiple conditions or actions.
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              useState simple state के लिए use होता है। <br/>
              useReducer complex state या multiple actions के लिए use होता है।
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q3. What is the difference between useMemo() and useCallback()?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              useMemo returns a memoized value. <br/>
              useCallback returns a memoized function.
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              useMemo किसी value को memorize करता है। <br/>
              useCallback किसी function को memorize करता है।
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q4. What are the rules of hooks?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              Call hooks only at the top level. <br/>
              Call hooks only inside functional components or custom hooks.
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              Hooks को हमेशा component के top level पर call करें। <br/>
              Hooks को केवल functional components या custom hooks में ही call करें।
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q5. What are side effects in React?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>Side effects are actions that affect something outside the component — like fetching data or interacting with the DOM.</div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>Side effects वो actions हैं जो component के बाहर असर डालते हैं — जैसे data fetch करना या DOM को modify करना।</div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q6. What is a Custom Hook?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>A custom hook is a reusable function that combines React hooks logic.</div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>Custom hook एक reusable function होता है जो hooks के logic को combine करता है।</div>
        </div>

        {/* ===========end============ */}

    </>
  )
}

export default LQuestions
