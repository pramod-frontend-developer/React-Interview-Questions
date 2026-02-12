import React from 'react'

const LQuestions = () => {
  return (
    <>
    
      <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3'>
        <div className='h4' style={{color:'black', fontWeight:'bolder'}}>
          Q1. What is Testing in React?
        </div>

        <div className='h5'>Ans (English):</div>
        <div style={{color:'red', fontWeight:'bolder'}}>
          Testing in React ensures that components behave as expected
          and prevents bugs when making code changes.
        </div>

        <div className='h5'>Ans (Hindi):</div>
        <div style={{color:'blue', fontWeight:'bolder'}}>
          React में Testing यह सुनिश्चित करती है कि component सही से काम कर रहा है
          और code change से कोई bug नहीं आया।
        </div>
      </div>

      {/* ===========end============ */}

      <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3'>
        <div className='h4' style={{color:'black', fontWeight:'bolder'}}>
          Q2. Difference between Unit Testing and Integration Testing?
        </div>

        <div className='h5'>Ans (English):</div>
        <div style={{color:'red', fontWeight:'bolder'}}>
          Unit Testing tests individual units like functions or components,
          while Integration Testing checks how multiple parts work together.
        </div>

        <div className='h5'>Ans (Hindi):</div>
        <div style={{color:'blue', fontWeight:'bolder'}}>
          Unit Testing में छोटे-छोटे parts को अलग-अलग test किया जाता है,
          जबकि Integration Testing में कई parts को एक साथ test किया जाता है।
        </div>
      </div>

      {/* ===========end============ */}

      <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3'>
        <div className='h4' style={{color:'black', fontWeight:'bolder'}}>
          Q3. What is Jest in React?
        </div>

        <div className='h5'>Ans (English):</div>
        <div style={{color:'red', fontWeight:'bolder'}}>
          Jest is a testing framework developed by Facebook
          used to run unit and integration tests in React applications.
        </div>

        <div className='h5'>Ans (Hindi):</div>
        <div style={{color:'blue', fontWeight:'bolder'}}>
          Jest एक testing framework है (Facebook द्वारा बनाया गया)
          जो React apps में unit और integration tests चलाने के लिए use होता है।
        </div>
      </div>

      {/* ===========end============ */}

      <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3'>
        <div className='h4' style={{color:'black', fontWeight:'bolder'}}>
          Q4. What is React Testing Library (RTL)?
        </div>

        <div className='h5'>Ans (English):</div>
        <div style={{color:'red', fontWeight:'bolder'}}>
          React Testing Library is used to test React components
          by simulating real user behavior like clicking and typing.
        </div>

        <div className='h5'>Ans (Hindi):</div>
        <div style={{color:'blue', fontWeight:'bolder'}}>
          React Testing Library components को ऐसे test करती है
          जैसे कोई real user app के साथ interact कर रहा हो।
        </div>
      </div>

      {/* ===========end============ */}

      <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3'>
        <div className='h4' style={{color:'black', fontWeight:'bolder'}}>
          Q5. What is Snapshot Testing?
        </div>

        <div className='h5'>Ans (English):</div>
        <div style={{color:'red', fontWeight:'bolder'}}>
          Snapshot Testing ensures that the UI does not change unexpectedly
          by comparing the current UI with a saved snapshot.
        </div>

        <div className='h5'>Ans (Hindi):</div>
        <div style={{color:'blue', fontWeight:'bolder'}}>
          Snapshot Testing UI में अचानक आए बदलावों को पकड़ती है
          और पुराने snapshot से compare करके verify करती है।
        </div>
      </div>

      {/* ===========end============ */}

      <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3'>
        <div className='h4' style={{color:'black', fontWeight:'bolder'}}>
          Q6. How can you simulate a button click in React Testing Library?
        </div>

        <div className='h5'>Ans (English):</div>
        <div style={{color:'red', fontWeight:'bolder'}}>
          By rendering the component and using
          fireEvent.click(buttonElement).
        </div>

        <div className='h5'>Ans (Hindi):</div>
        <div style={{color:'blue', fontWeight:'bolder'}}>
          Component render करने के बाद
          fireEvent.click(buttonElement) से button click simulate किया जाता है।
        </div>
      </div>

      {/* ===========end============ */}

    </>
  )
}

export default LQuestions
