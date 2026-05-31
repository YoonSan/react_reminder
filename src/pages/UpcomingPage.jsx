import React from 'react'
import ReminderCard from '../components/ReminderCard'

const UpcomingPage = () => {
  return (
    <div>
      <div className='grid grid-cols-1 md:gris-cols-2 lg:grid-cols-3 gap-5'>
      <ReminderCard isUpcoming={true} />
      <ReminderCard isUpcoming={true}/>
      <ReminderCard isUpcoming={true}/>
      <ReminderCard isUpcoming={true}/>
      <ReminderCard isUpcoming={true}/>
      <ReminderCard isUpcoming={true} />
      <ReminderCard isUpcoming={true}/>
      <ReminderCard isUpcoming={true}/>
      
    </div>
    </div>
  )
}

export default UpcomingPage