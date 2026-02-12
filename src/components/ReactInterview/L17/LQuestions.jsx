import React from 'react'

const LQuestions = () => { 
  return (
    <>
    
        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q1. What is a React Portal?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              A React Portal allows rendering of child components into a DOM node that exists outside the parent component’s DOM hierarchy.
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              React Portal हमें किसी component को उसके parent DOM tree के बाहर किसी दूसरे DOM node में render करने की अनुमति देता है।
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q2. How do you create a React Portal?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              By using ReactDOM.createPortal(child, container) where child is the element to render and container is the target DOM node.
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              React Portal बनाने के लिए ReactDOM.createPortal(child, container) का उपयोग किया जाता है,
              जहां child render होने वाला element होता है और container वो DOM node होता है जहां render करना है।
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q3. What are common use cases for Portals?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              Portals are commonly used for modals, popups, tooltips, dropdowns, and overlays.
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              Portals का उपयोग modals, popups, tooltips, dropdowns और overlays जैसे elements के लिए किया जाता है।
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q4. Do events bubble through Portals?</div>
            <div className='h5'>Ans (English):</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              Yes, events in a portal bubble up to the React tree as if the element was inside its parent hierarchy.
            </div>
            
            <div className='h5'>Ans (Hindi):</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              हाँ, Portal में होने वाले events भी React tree में वैसे ही bubble करते हैं जैसे element parent component के अंदर हो।
            </div>
        </div>

        {/* ===========end============ */}

        <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3 '>
            <div className='h4' style={{color:'black', fontWeight:'bolder'}}>Q5. Difference between Normal Rendering and Portal Rendering?</div>
            
            <div className='h5'>Normal Rendering:</div>
            <div style={{color:'red', fontWeight:'bolder'}}>
              Elements render inside the parent component’s DOM hierarchy.
            </div>

            <div className='h5'>Portal Rendering:</div>
            <div style={{color:'green', fontWeight:'bolder'}}>
              Elements render outside the parent DOM hierarchy (like modals, popups).
            </div>

            <div className='h5'>Hindi Summary:</div>
            <div style={{color:'blue', fontWeight:'bolder'}}>
              Normal rendering में elements parent के अंदर रहते हैं,
              जबकि Portal rendering में elements DOM के बाहर किसी अलग जगह render होते हैं।
            </div>
        </div>

        {/* ===========end============ */}

    </>
  )
}

export default LQuestions
