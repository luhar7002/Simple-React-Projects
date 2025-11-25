import React from 'react'

const Header = () => {
    let customCss = "error" ;
    const rahulStrength = ["Brave" , "Curious" , "Popular" , "Learning"]
  return (
    <>
    <h1 className='heading'>Rahul Learning React</h1>
    <p className='slogan'>Time is Precious</p>

    {/* Javascript Expression */}
     <p className={customCss}>25 + 75 = {25+75}</p>
    <ul>
    {
        rahulStrength.map((item,index) => (<li key={index}>{item}</li>))
    }
    </ul>
    </>
  )
}

export default Header