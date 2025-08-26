import React, { useState } from 'react'
import axios from 'axios';
import { toast } from 'react-toastify';

const AddGradesPage = () => {

  const [grade,setGrade] = useState('');
  const [category,setCategory] = useState('');
  const [imageFile,setImageFile] = useState(null);
  const [assessment,setAssessment] = useState('');
  const [project,setProject] = useState('');

  const sumbitForm = async (e) => {
    e.preventDefault();

    const gradeData = {
      "grade": grade,
      "category": category,
      "assessment": assessment,
      "projects": project
    }
    
    const formData = new FormData();
    formData.append('imageFile',imageFile);
    formData.append('grade',
      new Blob([JSON.stringify(gradeData)],{type: 'application/json'})
    );
    

    try{
      const res = await axios.post("http://localhost:8081/api/grade",
        formData,{
          headers: {"Content-Type": "multipart/form-data"},
        },
      )

      toast.success('grade successfully added!');

      // Reset form after successful submission
      setGrade('');
      setCategory('');
      setImageFile(null);
      setAssessment('');
      setProject('');
    }
    catch(error){
      toast.error('failed adding grade!');
    }
  }

  return (
    <div className='bg-gray-900 text-white p-5'>
      <h1 className='text-center mt-5 font-semibold text-[20px] uppercase mb-7'>
        Add Grades
      </h1>
      <div className='border-2 border-green-400 rounded-lg shadow p-5 w-full m-auto md:w-190'>
        <form onSubmit={sumbitForm}>
          <div className='flex flex-col space-y-2 mb-4'>
            <label htmlFor="grade_name" className='uppercase'>Grade Name:</label>
            <input 
              type="text" name="grade" id="grade" 
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              required
              className='p-2 border border-green-400 rounded-2xl'
            />
          </div>
          <div className='flex flex-col space-y-2 mb-4'>
            <label htmlFor="category" className='uppercase'>Category:</label>
            <input 
              type="text" name="category" id="category" 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              className='p-2 border border-green-400 rounded-2xl'
            />
          </div>
          <div className='flex flex-col space-y-2 mb-4'>
            <label htmlFor="image" className='uppercase'>Image file:</label>
            <input 
              type="file" name="image" id="image" 
              onChange={(e) => setImageFile(e.target.files[0])}
              required
              accept="image/*" 
              className='p-2 border border-green-400 rounded-2xl'
            />
          </div>
          <div className='flex flex-col space-y-2 mb-4'>
            <label htmlFor="assessments" className='uppercase'>Assessments</label>
            <textarea 
              name="assessments" id="assessment"
              rows={6}
              value={assessment}
              onChange={(e) => setAssessment(e.target.value)}
              required
              className='p-2 border border-green-400 rounded-2xl'
            >
            </textarea>
          </div>
          <div className='flex flex-col space-y-2 mb-4'>
            <label htmlFor="projects" className='uppercase'>Projects</label>
            <textarea 
              name="projects" id="projects"
              rows={6}
              value={project}
              onChange={(e) => setProject(e.target.value)}
              required
              className='p-2 border border-green-400 rounded-2xl'
            >
            </textarea>
          </div>
          <div className='flex flex-col space-y-2 mt-14 mb-6'>
            <button 
              type="submit"
              className='bg-green-400 p-2 rounded-2xl font-semibold'
            >
              ADD GRADE
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddGradesPage