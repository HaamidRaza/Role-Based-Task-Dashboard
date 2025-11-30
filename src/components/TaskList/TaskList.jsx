import React from 'react'
import NewTask from './NewTask'
import AcceptTask from './AcceptTask'
import CompleteTask from './CompleteTask'
import Failed from './Failed'

const TaskList = ({data}) => {
  return (
    <div id='TaskList' className='flex overflow-x-auto items-center justify-start gap-5 flex-nowrap h-[55%] w-full py-5 mt-10'>
        {data.tasks.map((e, idx)=>{
            if(e.active){
            return    <AcceptTask key={idx} data={e}/>
            }
            if(e.completed){
            return    <CompleteTask key={idx} data={e}/>
            }
            if(e.failed){
            return   <Failed key={idx} data={e}/>
            }
            if(e.newTask){
            return   <NewTask key={idx} data={e}/>
            }
        })}
    </div>
  )
}

export default TaskList