import React from 'react'

const LQuestions = () => { 
  return (
    <>
    
        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q1. What is Conditional Rendering in React?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>Conditional Rendering means rendering components or elements based on conditions, like using if, ternary, or &&.</div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>Conditional Rendering का मतलब है किसी condition के आधार पर component या element को दिखाना या छिपाना।</div>
        </div>

        {/* ===========end============ */}
       
        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q2. What are the different ways to perform Conditional Rendering?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              Using if-else <br/>
              Using Ternary Operator (condition ? true : false) <br/>
              Using Logical AND (&&)
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              if-else statement <br/>
              Ternary Operator <br/>
              Logical AND Operator (&&)
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q3. What is the role of the key prop in lists?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>key helps React identify each list item uniquely so it can re-render efficiently.</div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>key React को हर list item की unique पहचान देता है ताकि वो efficiently re-render कर सके।</div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q4. Why should we not use array index as a key?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>Because if the list items change order or get deleted, React may reuse wrong elements, causing bugs.</div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>क्योंकि अगर list के elements का order बदलता है या delete होते हैं, तो React गलत items को reuse कर सकता है जिससे UI में bug आ सकता है।</div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q5. How can you render a list of components dynamically?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>By using the JavaScript map() method and passing each item as a prop to the component.</div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>map() function से हर item को iterate करके component को props के रूप में pass किया जाता है।</div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q6. How can you display fallback UI when list is empty?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              By using conditional rendering: <br/>
              {"{list.length > 0 ? renderList() : <p>No Data Found</p>}"}
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              अगर list खाली हो तो fallback UI दिखाने के लिए: <br/>
              {"{list.length > 0 ? renderList() : <p>No Data Found</p>}"}
            </div>
        </div>

        {/* ===========end============ */}

    </>
  )
}

export default LQuestions
