import React, { useState } from 'react'
import { useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const AddNoticePage = () => {

  const[name,setName] = useState('');
  const[subject,setSubject] = useState('');
  const[message,setMessage] = useState('');
  const[priority,setPriority] = useState(1);
  const[publicationDate,setPublicationDate] = useState('');
  const[publicationEndDate,setPublicationEndDate] = useState('');

  const submitForm = async (event) => {

    event.preventDefault();


    const notice = {
      "author": name,
      "subject": subject,
      "message": message,
      "priorityLevel": priority,
      "publishDate": publicationDate,
      "endDate": publicationEndDate
    }

        try{
          const res = await axios.post("http://localhost:8081/api/notice",
            notice
          )

          setName('');
          setMessage('');
          setSubject('');
          setPriority(1);
          setPublicationDate('');
          setPublicationEndDate('');
          
          toast.success("Notice is successfully added!");
        }
        catch(error){
          console.log(error,"error adding notice")
          toast.error("error adding notice");
        }

  }

  return (
    <div className='bg-gray-900 text-white p-5'>
      <h1 className='text-center font-semibold text-[22px] mb-7'>
        Add Notice Form
      </h1>
      <div className='w-full m-auto border-2 border-green-400 p-5 rounded-2xl shadow md:w-180'>
        <form onSubmit={submitForm}>
          <div className='flex flex-col mb-4'>
            <label htmlFor="author" className='font-semibold'>
              Author names:
            </label>
            <input 
              type="text" 
              name="author" 
              id="author" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className='p-2 border border-green-400 rounded-2xl'
            />
          </div>
           <div className='flex flex-col mb-4'>
            <label htmlFor="subject" className='font-semibold'>
              Subject(TOPIC):
            </label>
            <input 
              type="text" 
              name="subject" 
              id="subject" 
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
              className='p-2 border border-green-400 rounded-2xl'
            />
          </div>
          <div className='flex flex-col mb-4'>
            <label htmlFor="message" className='font-semibold'>
              Message:
            </label>
            <textarea 
              name="message" 
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={8}
              className='p-2 border border-green-400 rounded-2xl'
            >
            </textarea>
          </div>
          <div className='flex flex-col mb-4'>
            <label htmlFor="priority" className='font-semibold'>
              Priority level:
            </label>
            <select 
              name='priority'
              id='priority'
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              required
              className='p-2 bg-gray-800 border border-green-400 rounded-2xl'
            >
              <option value="1">High priority</option>
              <option value="2">Medium priority</option>
              <option value="3">Low Priority</option>
            </select>
          </div>
          <div className='flex flex-col mb-4'>
            <label htmlFor="publication_date" className='font-semibold'>
              Publication date:
            </label>
            <input 
              type="date" 
              name="publication_date" 
              id="publication_date" 
              value={publicationDate}
              onChange={(e) => setPublicationDate(e.target.value)}
              required
              className='p-2 bg-gray-700 border border-green-400 rounded-2xl'
            />
          </div>
          <div className='flex flex-col mb-4'>
            <label htmlFor="end_date">Publication end-date:</label>
            <input 
              type="date" 
              name="end_date" 
              id="end_date" 
              value={publicationEndDate}
              onChange={(e) => setPublicationEndDate(e.target.value)}
              required
              className='p-2 bg-gray-700 border border-green-400 rounded-2xl'
            />
          </div>
          <div className='flex flex-col mb-9 mt-10'>
            <button 
              type="submit"
              className='p-2 bg-green-400 rounded-2xl hover:bg-green-500'
            >
              Add Notice
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddNoticePage