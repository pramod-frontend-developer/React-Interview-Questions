import React from 'react'

const LQuestions = () => { 
  return (
    <>
    
        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q1. What is State in React?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>State is a built-in object used to store data that changes over time in a component.</div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>State एक built-in object है जो component के अंदर बदलने वाला data store करता है।</div>
        </div>

        {/* ===========end============ */}
       
        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q2. What is the difference between Props and State?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              Props are passed from parent components and are immutable, while State is managed inside the component and is mutable.
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              Props parent से data भेजने के लिए होते हैं, जबकि State किसी component के अंदर data बदलने के लिए।
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q3. What is useState() Hook?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>useState() adds state to functional components and returns an array with [value, setValue].</div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>useState() functional components में state जोड़ता है और [value, setValue] की array देता है।</div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q4. What is useEffect() Hook?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>useEffect() handles side effects like API calls, timers, or lifecycle actions in functional components.</div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>useEffect() functional components में side effects जैसे API call या cleanup को संभालता है।</div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q5. Why is State Immutable?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>Because React uses immutability to detect changes and re-render efficiently.</div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>क्योंकि React immutability का उपयोग changes detect करने और efficient rendering के लिए करता है।</div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q6. Explain componentDidMount() and componentWillUnmount()?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              componentDidMount() runs after mounting and is used for API calls. 
              componentWillUnmount() runs before unmounting and is used for cleanup.
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              componentDidMount() component के mount होने के बाद चलता है (API call के लिए)।  
              componentWillUnmount() unmount से पहले चलता है (cleanup के लिए)।
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q7. What is Hook Dependency Array in useEffect()?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              It tells React when to re-run the effect.  
              Empty array [] → runs only once on mount.  
              With dependencies [count] → runs when count changes.
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              यह React को बताता है कि useEffect कब चले।  
              Empty array [] → सिर्फ एक बार चले (mount के समय)।  
              [count] → जब count बदले तभी चले।
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q8. Can we use multiple useState and useEffect hooks?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>Yes, you can use multiple useState and useEffect hooks in a single component.</div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>हाँ, एक component में आप कई useState और useEffect hooks का उपयोग कर सकते हैं।</div>
        </div>

        {/* ===========end============ */}

    </>
  )
}

export default LQuestions
