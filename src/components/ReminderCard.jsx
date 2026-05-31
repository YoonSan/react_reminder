import React from 'react'

const ReminderCard = ({isUpcoming=false}) => {
  return (
    <div className='shadow rounded-3xl p-6 max-w-xl bg-amber-100'>
        <span className='text-xs px-4 py-1 rounded-md bg-orange-500'>Pending</span>
        <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 sm:mb-2 gap-x-4'>
            <h2 className='text-3xl font-medium'>Reminder Title</h2>
            <div>
                <button  className='bg-blue-50 hover:bg-blue-300 py-0.5 px-2 rounded'>✏️</button>
                <button className='bg-red-100 hover:bg-red-300 py-0.5 px-2 rounded'>🗑️</button>
            </div>
        </div>
        <div className='flex gap-2 text-orange-500 pt-1 pb-2 text-xs'>
            <span>🗓️ 2026 May 29</span>
            <span>🕖 1:00 PM</span>
        </div>
        <p className='mb-4'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quia blanditiis delectus sint velit aperiam alias! A eveniet expedita similique. Cumque, numquam obcaecati? Ratione iste voluptas consequuntur nisi, aliquid beatae distinctio.
        </p>
        {!isUpcoming && (
            <button className='bg-orange-500 rounded-md px-4 py-1 text-sm'>Mark as Completed</button>
        )}
    </div>
  )
}

export default ReminderCard