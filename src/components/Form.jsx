import React from 'react'
import { useForm } from 'react-hook-form'

const Form = () => {
const {register, handleSubmit} = useForm();

const submitform = (data) => {
  console.log(data);
}

  return (
    <form onSubmit={handleSubmit()}>

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">

        <div className="sm:col-span-2">
          <label htmlFor="title" className="block mb-2 text-sm font-medium text-gray-900">
            Title
          </label>
          <input 
            type="text" 
            id="name"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
            placeholder="add reminder title name" required
            
            {...register("title")}
            />
        </div>

        <div className="w-full">
          <label htmlFor="date" className="block mb-2 text-sm font-medium text-gray-900">
            Date
          </label>
          <input type="date" name="date" id="date"
            className="bg-gray-50 border border-gray-300 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
            required 
            {...register("date")}/>
        </div>

        <div className="w-full">
          <label 
          htmlFor="status" 
          className="block mb-2 text-sm font-medium text-gray-900"
          placeholder="status" defaultValue={pending}>
            Time
          </label>
          <select
            {...register("status")}
            name="status"
            id="status"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
            required
           >
            <option name="pending">pending</option>
            <option name="completed">completed</option>
            <option name="ccccc">ccccc</option>
            </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="description" className="block mb-2 text-sm font-medium text-gray-900">
            Description
          </label>
          <textarea id="description" rows="8"
            className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300"
            placeholder="Your description here
            "
            {...register("description")}
            ></textarea>
        </div>

      </div>

      <button type="submit"
        className="inline-flex items-center px-5 py-2.5 mt-4 sm:mt-6 text-sm font-medium text-center text-white bg-orange-500 rounded-lg">
        Add Reminder
      </button>

    </form>
  )
}

export default Form