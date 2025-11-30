import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {
    
    const [userData,setUserData] = useContext(AuthContext)

    const [title, setTitle] = useState('')
    const [date, setDate] = useState('')
    const [description, setDescription] = useState('')
    const [taskAssignTo, setTaskAssignTo] = useState('')
    const [category, setCategory] = useState('')


    const submitHandler = (e) =>{
        e.preventDefault()

        const newTask = {
            title, 
            description, 
            date,
            category, 
            active: false, 
            newTask: true, 
            failed: false, 
            completed: false }
        
        const updatedUserData = userData.map(user => {
            if (user.name === taskAssignTo) {
                return {
                ...user,
                tasks: [...user.tasks, newTask],
                taskCounts: {
                ...user.taskCounts,
                newTask: user.taskCounts.newTask + 1
                    }
                };
            }
                return user;
            });

        setUserData(updatedUserData);

        setTitle('')
        setDate('')
        setDescription('')
        setTaskAssignTo('')
        setCategory('')
    }

  return (
    <div className='p-5 bg-[#1c1c1c] mt-5 rounded'>
        <form onSubmit={(e)=>{
            submitHandler(e)
        }} className='flex flex-wrap w-full items-start justify-between'>
        <div className='w-1/2'>
            <div>
                <h3 className='text-lg text-gray-300 mb-0.5'>Task Title</h3>
                <input type="text" placeholder='Make Design' 
                value={title}
                onChange={(e)=>{
                    setTitle(e.target.value)
                }}
                className='text-m py-1 px-2 w-4/5 rounded outline-none  font-semibold bg-transparent border-[1px] border-gray-400 mb-4' />
            </div>
            <div>
                <h3 className='text-lg text-gray-300 mb-0.5'>Date</h3>
                <input type="date" 
                value={date}
                onChange={(e)=>{
                    setDate(e.target.value)
                }}
                className='text-m py-1 px-2 w-4/5 rounded outline-none bg-transparent  font-semibold border-[1px] border-gray-400 mb-4'/>
            </div>
            <div>
                <h3 className='text-lg text-gray-300 mb-0.5'>Assign To</h3>
                <input 
                value={taskAssignTo}
                onChange={(e)=>{
                    setTaskAssignTo(e.target.value)
                }}
                className='text-m py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] font-semibold  border-gray-400 mb-4'
                type="text" placeholder='Employee name'/>
            </div>
            <div>
                <h3 className='text-lg text-gray-300 mb-0.5'>Category</h3>
                <input 
                value={category}
                onChange={(e)=>{
                    setCategory(e.target.value)
                }}
                 className='text-m py-1 px-2 w-4/5 rounded outline-none bg-transparent font-semibold  border-[1px] border-gray-400 mb-4'
                type="text" placeholder='design, dev, etc' />
            </div>
        </div>
        <div className='w-2/5 flex flex-col items-start'>
            <h3 className='text-lg text-gray-300 mb-0.5'>Description</h3>
            <textarea 
                value={description}
                onChange={(e)=>{
                    setDescription(e.target.value)
                }}
            className='w-full h-44 text-m py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400'
            name="" id="" ></textarea>
            <button className='text-zinc-900 bg-[#AFD08F] py-3 hover:bg-[#88aa66] px-5 rounded text-lg  font-bold mt-4 w-full'>Create Task</button>
        </div>
        </form>
    </div>
  )
}

export default CreateTask