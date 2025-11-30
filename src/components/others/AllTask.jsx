import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {
  
    // const [userData,setUserData] = useContext(AuthContext)
    const [userData,setUserData] = useContext(AuthContext)
    return(
    <div id="AllTask" className='bg-[#1c1c1c] p-5 mt-5 rounded'>
        <div className='bg-[#0471A6] py-2 px-4 mb-5 flex justify-between rounded'>
            <h2 className='text-xl font-bolder w-1/5'>Employee Name</h2>
            <h3 className='text-xl font-bolder w-1/5'>New Task</h3>
            <h5 className='text-xl font-bolder w-1/5'>Active Task</h5>
            <h5 className='text-xl font-bolder w-1/5'>Completed</h5>
            <h5 className='text-xl font-bolder w-1/5'>Failed</h5>
        </div>
        <div className=''>
        {userData.map(function(elem,idx){
            return(
        <div key={idx} className='border-2 border-[#b4ee79] mb-2 py-2 px-4 flex justify-between rounded'>
            <h2 className='text-lg font-bold w-1/5'>{elem.name}</h2>
            <h3 className='text-lg font-bold w-1/5 text-[#89AAE6]'>{elem.taskCounts.newTask}</h3>
            <h5 className='text-lg font-bold w-1/5 text-yellow-400'>{elem.taskCounts.active}</h5>
            <h5 className='text-lg font-bold w-1/5 text-[#9CFC97]'>{elem.taskCounts.completed}</h5>
            <h5 className='text-lg font-bold w-1/5 text-red-400'>{elem.taskCounts.failed}</h5>
        </div>)
            }
        )
    }
        </div>
    </div>    
)
}

export default AllTask