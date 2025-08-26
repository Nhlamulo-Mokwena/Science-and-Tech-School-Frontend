import { useState } from 'react'
import {
  RouterProvider,
  Route,
  createBrowserRouter,
  createRoutesFromElements} from 'react-router-dom'
import NavBar from './components/NavBar'
import HomePage from './pages/HomePage'
import MainLayout from './layout/MainLayout'
import ClassesPage from './pages/ClassesPage'
import AdminLoginPage from './pages/AdminLoginPage'
import AdminRegisterPage from './pages/AdminRegisterPage'
import AdminPage from './pages/AdminPage'
import AddGradesPage from './pages/AddGradesPage'
import AddSubjectPage from './pages/AddSubjectPage'
import GradeFormPage from './pages/GradeFormPage'
import RegisterStudentPage from './pages/RegisterStudentPage'
import CourseInfoPage from './pages/CourseInfoPage'
import AboutUsPage from './pages/AboutUsPage'
import NoticePage from './pages/NoticePage'
import AddNoticePage from './pages/AddNoticePage'
import DeleteCoursePage from './pages/DeleteCoursePage'
import AllCoursePage from './pages/AllCoursePage'
import DeleteSubjectForm from './pages/DeleteSubjectForm'
import UpdateAllCoursePage from './pages/UpdateAllCoursePage'
import UpdateAllSubjectPage from './pages/UpdateAllSubjectPage'
import UpdateSubjectForm from './pages/UpdateSubjectForm'

function App() {
 
  const routes = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<MainLayout/>}>
        <Route index element={<HomePage/>}/>
        <Route path='/classes' element={<ClassesPage/>}/>
        {/* <Route path='/admin/login' element={<AdminLoginPage/>}/>
        <Route path='/admin/login/register' element={<AdminRegisterPage/>}/> */}
        <Route path='/admin/home' element={<AdminPage/>}/>
        <Route path='/admin/home/add-grades' element={<AddGradesPage/>}/>
        <Route path='/admin/home/add-subjects' element={<AddSubjectPage/>}/>
        <Route path='/admin/home/add-subjects/:id' element={<GradeFormPage/>}/>
        <Route path='/admin/home/add-notices' element={<AddNoticePage/>}/>
        <Route path='/admin/home/delete-course' element={<DeleteCoursePage/>}/>
        <Route path='/admin/home/delete-course/:id' element={<AllCoursePage/>}/>
        <Route path='/admin/home/delete-subject/:id/:subject_id' element={<DeleteSubjectForm/>}/>
        <Route path='/admin/home/update-course' element={<UpdateAllCoursePage/>}/>
        <Route path='/admin/home/update-course/:id' element={<UpdateAllSubjectPage/>} />
        <Route path='/admin/home/update-course/:id/:subject_id' element={<UpdateSubjectForm/>} />
        <Route path='/classes/register/:id' element={<RegisterStudentPage/>}/>
        <Route path='/classes/info/:id'element={<CourseInfoPage/>}/>
        {/* <Route path='/about' element={<AboutUsPage/>}/> */}
        <Route path='/notices' element={<NoticePage/>}/>
      </Route>
    )
  )

  return (
   <RouterProvider router={routes}/>
  )
}

export default App
