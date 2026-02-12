import React from 'react'

const LQuestions = () => {
  return (
    <>

      <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3'>
        <div className='h4' style={{color:'black', fontWeight:'bolder'}}>
          Q1. What is Deployment in React?
        </div>

        <div className='h5'>Ans (English):</div>
        <div style={{color:'red', fontWeight:'bolder'}}>
          Deployment is the process of making your React application
          accessible to users on the internet.
        </div>

        <div className='h5'>Ans (Hindi):</div>
        <div style={{color:'blue', fontWeight:'bolder'}}>
          Deployment का मतलब है React app को internet पर live करना
          ताकि users उसे access कर सकें।
        </div>
      </div>

      {/* ===========end============ */}

      <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3'>
        <div className='h4' style={{color:'black', fontWeight:'bolder'}}>
          Q2. Difference between Development build and Production build?
        </div>

        <div className='h5'>Ans (English):</div>
        <div style={{color:'red', fontWeight:'bolder'}}>
          Development build is used for testing and debugging,
          while Production build is optimized for speed and performance.
        </div>

        <div className='h5'>Ans (Hindi):</div>
        <div style={{color:'blue', fontWeight:'bolder'}}>
          Development build debugging और testing के लिए होती है,
          जबकि Production build performance और speed के लिए optimize होती है।
        </div>
      </div>

      {/* ===========end============ */}

      <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3'>
        <div className='h4' style={{color:'black', fontWeight:'bolder'}}>
          Q3. Name some platforms to deploy React apps.
        </div>

        <div className='h5'>Ans (English):</div>
        <div style={{color:'red', fontWeight:'bolder'}}>
          Popular platforms include Vercel, Netlify,
          Firebase Hosting, and GitHub Pages.
        </div>

        <div className='h5'>Ans (Hindi):</div>
        <div style={{color:'blue', fontWeight:'bolder'}}>
          React apps को deploy करने के लिए
          Vercel, Netlify, Firebase Hosting और GitHub Pages use किए जाते हैं।
        </div>
      </div>

      {/* ===========end============ */}

      <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3'>
        <div className='h4' style={{color:'black', fontWeight:'bolder'}}>
          Q4. What are Environment Variables in React?
        </div>

        <div className='h5'>Ans (English):</div>
        <div style={{color:'red', fontWeight:'bolder'}}>
          Environment Variables store sensitive data like API URLs
          securely outside the source code.
        </div>

        <div className='h5'>Ans (Hindi):</div>
        <div style={{color:'blue', fontWeight:'bolder'}}>
          Environment Variables sensitive data
          (जैसे API key, Base URL) को code से बाहर और secure रखती हैं।
        </div>
      </div>

      {/* ===========end============ */}

      <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3'>
        <div className='h4' style={{color:'black', fontWeight:'bolder'}}>
          Q5. How can you make your React app SEO-friendly?
        </div>

        <div className='h5'>Ans (English):</div>
        <div style={{color:'red', fontWeight:'bolder'}}>
          By using React Helmet, proper meta tags,
          sitemap generation, and Server-Side Rendering (Next.js).
        </div>

        <div className='h5'>Ans (Hindi):</div>
        <div style={{color:'blue', fontWeight:'bolder'}}>
          SEO friendly बनाने के लिए React Helmet,
          meta tags, sitemap और SSR (Next.js) का उपयोग किया जाता है।
        </div>
      </div>

      {/* ===========end============ */}

      <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3'>
        <div className='h4' style={{color:'black', fontWeight:'bolder'}}>
          Q6. What is a PWA in React?
        </div>

        <div className='h5'>Ans (English):</div>
        <div style={{color:'red', fontWeight:'bolder'}}>
          A PWA (Progressive Web App) allows a React app
          to work offline and be installable like a native app.
        </div>

        <div className='h5'>Ans (Hindi):</div>
        <div style={{color:'blue', fontWeight:'bolder'}}>
          PWA React app को offline चलाने
          और mobile में native app की तरह install करने की सुविधा देता है।
        </div>
      </div>

      {/* ===========end============ */}

      <div style={{border:'1px solid black', borderRadius:'20px', margin:'100px 0'}} className='p-3'>
        <div className='h4' style={{color:'black', fontWeight:'bolder'}}>
          Q7. Why do we use npm run build before deployment?
        </div>

        <div className='h5'>Ans (English):</div>
        <div style={{color:'red', fontWeight:'bolder'}}>
          Because it bundles, compresses, and optimizes all files
          for faster performance in production.
        </div>

        <div className='h5'>Ans (Hindi):</div>
        <div style={{color:'blue', fontWeight:'bolder'}}>
          क्योंकि npm run build सभी files को
          optimize और compress करके production के लिए तैयार करता है,
          जिससे website fast चलती है।
        </div>
      </div>

      {/* ===========end============ */}

    </>
  )
}

export default LQuestions
