import React from 'react'
import { Link } from 'react-router-dom'

const Profile = () => {
  return (
    <>
    <div className='flex justify-between items-center  shadow p-7'>
        <h1 className='font-bold text-2xl text-slate-800'><Link to={'/'}>Recipe sharing Platform</Link></h1>
        <h1 className='font-bold text-xl text-gray-800'><Link to={'/profile'} >profile</Link></h1>
        
     </div>

     <div className='flex justify-around'>
     <div className='  items-center '>
        <h1 className='font-bold text-2xl '>filter</h1>
        <div>
            <input type="radio" />  category
        </div>
        
     </div>

     <div>
        <div className="flex items-center border pr-3 gap-2 bg-white border-gray-500/30 h-10 rounded-md overflow-hidden max-w-md w-full">
            <input type="text" placeholder="Search for recipies" className="w-full h-full pl-5 outline-none text-gray-500 placeholder-gray-500 text-sm" /> 
            <div className="h-6 w-px bg-gray-500/50"></div>
            <button type="button">
                search
            </button>
        </div>
     </div>

     

     
     </div>

     <div className='border rounded-2xl h-90 w-70 p-5'>
        <img className='w-full'  src="" alt="" />
        <h1>title</h1>
        <h1>author</h1>
        <h2>list all ingredients</h2>
        <h2>description</h2>
        <h2>preparation</h2>

     </div>
    </>
  )
}

export default Profile