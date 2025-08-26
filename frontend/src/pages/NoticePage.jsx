import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'
import Loader from '../components/Loader'
import NoticeCard from '../components/NoticeCard'

const NoticePage = () => {

  const [notices,setNotices] = useState([]);
  const [loading,setLoading] = useState(true);
  const [noticesList, setNoticesList] = useState([]); 

  const dertimineColor = (value) => {

    let color = 'p-2 rounded-2xl text-center font-semibold ';

    if(value == 1){
      color += 'bg-red-500'
    }
    else if(value == 2){
      color += 'bg-orange-400'
    }
    else{
      color += 'bg-green-400'
    }

    return color;
  }

  const dertiminePriority = (value) => {

    let priority = '';
    
    if(value == 1){
      priority = 'High priority'
    }
    else if(value == 2){
      priority = 'Medium priority'
    }
    else{
      priority = 'Low priority'
    }

    return priority;
  }

  useEffect(() => {
    const fetchData = async () => {
      try{
        const res = await axios.get("http://localhost:8081/api/notices");
        setNotices(res.data);
        checkNoticesNotExpired(res.data)
      }
      catch(error){
        console.log(error,'error fetching data!');
      }
      finally{
        setLoading(false);
      }
    }

    fetchData();
  },[])

  const checkNoticesNotExpired = (noticeData) => {
    const today = new Date();
    const todayString = today.toISOString().split('T')[0];

    const filteredNotices = [];

    noticeData.forEach((n) => {
      // If endDate is after today (notice hasn't expired)
      if (n.endDate > todayString) {
        filteredNotices.push(n);
      }
    });

    setNoticesList(filteredNotices); // Update state
  };

  return (
    <div className='bg-gray-900 text-white p-5'>
      <>
        {
          loading 
          ?
           <Loader loading={loading}/>
          : 
          <div>
            {
              noticesList 
              ?
               <div className='p-5'>
                <h1 className='text-center mb-5 text-2xl text-green-400'>
                  All Available Notices
                </h1>
                  <div className='m-auto grid gap-4 md:w-180'>
                      {noticesList.map((n) => (
                        <NoticeCard key={n.id}>
                          <div className='flex flex-col'>
                            <p className={dertimineColor(n.priorityLevel)}>
                                {dertiminePriority(n.priorityLevel)}
                            </p>
                            <h1 className='pt-5 pb-5 text-center'>{n.subject}</h1>
                          </div>
                          <p className='text-center'>
                            {n.message}
                          </p>
                          <div className='flex flex-col space-y-2 mt-9 italic'>
                            <p>{n.author}</p>
                            <p>{n.publishDate}</p>
                          </div>
                        </NoticeCard>
                      ))}
                    </div>
              </div>
               
               : 
                <div className='flex justify-center items-center mb-70 mt-70'>
                  <h1 className='uppercase text-green-300 text-2xl text-center font-semibold'>
                    No available notices at the moment
                  </h1>
                </div>
            }
           </div>
        } 
      </>
    </div>
  )
}

export default NoticePage