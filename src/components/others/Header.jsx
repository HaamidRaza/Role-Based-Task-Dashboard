import React from 'react'

const Header = (props) => {

  const logOutUser = () => {
    localStorage.setItem('loggedInUser','')
    props.changeUser('')
    // window.location.reload();
  }
  return (
    <div className='flex items-end justify-between'>
        <h1 className='text-2xl font-medium'>Hello, <br /> <span className='text-4xl'>Dosto</span>👋</h1>
        <button onClick={logOutUser} className='bg-red-600 text-lg text-white px-4 py-2 rounded-sm font-semibold'>Log Out</button>
    </div>
  )
}

export default Header