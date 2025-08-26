import React from 'react'
import { useEffect,useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import Loader from '../components/Loader'
import { toast } from 'react-toastify'

const RegisterStudentPage = () => {

  const [grade,setGrade] = useState([]);
  const [loading,setLoading] = useState(true);
  const { id } = useParams();

  const [name,setName] = useState('');
  const [surname,setSurname] = useState('');
  const [age,setAge] = useState('');
  const [gender,setGender] = useState('male');
  const [guardianName,setGuardianName] = useState('');
  const [guardianEmail,setGuardianEmail] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try{
        const res = await axios.get(`http://localhost:8081/api/grade/${id}`);
        setGrade(res.data);
      }
      catch(error){
        console.log("error fetching grade!");
      }
      finally{
        setLoading(false);
      }
    }

    fetchData();
  },[])

  const submitForm = async (event) => {
    event.preventDefault();

    const student = {
      "name": name,
      "surname": surname,
      "age": age,
      "gender": gender,
      "guardianName": guardianName,
      "guardianEmail": guardianEmail,
      "gradeId": id
    }

    try{
      const res = await axios.post("http://localhost:8081/api/student",
        student
      )
      
      setName('')
      setSurname('')
      setAge('')
      setGender('male')
      setGuardianName('')
      setGuardianEmail('')

      toast.success(name + " is successfully registered!");
    }
    catch(error){
      console.log(error)
      toast.error("error registering student!")
    }
  }

  return (
    <div className='bg-gray-900 text-white p-5'>
      <>
        {
          loading ? 
          <Loader loading={loading}/> :
          <div>
            <h1 className='text-center font-extrabold text-2xl mb-7'>
              Register {grade.category} Student
            </h1>
            <div className='border-2 border-green-400 rounded-2xl w-full m-auto p-5 md:w-170'>
              <form onSubmit={submitForm}>
                <div className='flex flex-col mb-4'>
                  <label htmlFor="name">Student name:</label>
                  <input 
                    type="text" 
                    name="name" 
                    id="name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className='p-2 border border-green-400 rounded-2xl'
                  />
                </div>
                <div className='flex flex-col mb-4'>
                  <label htmlFor="surname">Student Surname:</label>
                  <input 
                    type="text" 
                    name="surname" 
                    id="surname" 
                    value={surname}
                    onChange={(e) => setSurname(e.target.value)}
                    required
                    className='p-2 border border-green-400 rounded-2xl'
                  />
                </div>
                <div className='flex flex-col mb-4'>
                  <label htmlFor="age">Student age:</label>
                  <input 
                    type="number" 
                    name="age" 
                    id="age" 
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    required
                    className='p-2 border border-green-400 rounded-2xl'
                  />
                </div>
                <div className='flex flex-col mb-4'>
                  <label htmlFor="name">Gender:</label>
                  <select 
                    name="gender" 
                    id="gender"
                    required
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className='p-2 bg-gray-900 border border-green-400 rounded-2xl'
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className='flex flex-col mb-4'>
                  <label htmlFor="guardian_name">Guardian Name:</label>
                  <input 
                    type="text" 
                    name="guardian_name" 
                    id="guardian_name" 
                    value={guardianName}
                    onChange={(e) => setGuardianName(e.target.value)}
                    required
                    className='p-2 border border-green-400 rounded-2xl'
                  />
                </div>
                <div className='flex flex-col mb-4'>
                  <label htmlFor="guardian_email">Guardian Email:</label>
                  <input 
                    type="email" 
                    name="guardian_email" 
                    id="guardian_email" 
                    value={guardianEmail}
                    onChange={(e) => setGuardianEmail(e.target.value)}
                    required
                    className='p-2 border border-green-400 rounded-2xl'
                  />
                </div>
                <div className='flex flex-col mt-11 mb-7'>
                  <button 
                    type="submit"
                    className='bg-green-400 p-2 rounded-2xl hover:bg-green-500 cursor-pointer'
                  >
                    Register
                  </button>
                </div>
              </form>
            </div>
          </div>
        }
      </>
    </div>
  )
}

export default RegisterStudentPage