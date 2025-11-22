import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import AgendarConsulta from './pages/psico/AgendarConsulta'
import Login from './pages/Login'
import StudentDashboard from './pages/student/StudentDashboard'
import TeacherDashboard from './pages/teacher/TeacherDashboard'
import TeacherDifficulties from './pages/teacher/TeacherDifficulties'
import TeacherMessages from './pages/teacher/TeacherMessages'
import TeacherReports from './pages/teacher/TeacherReports'
import TeacherStudents from './pages/teacher/TeacherStudents'
import TeacherTasks from './pages/teacher/TeacherTasks'

function App() {
  return (
    <Routes>
      <Route path='/' element={<LandingPage />}/>
      <Route path='/agendar-consulta' element={<AgendarConsulta />} />
      <Route path='/login' element={<Login />} />
      <Route path='/aluno/dashboard' element={<StudentDashboard />} />
      <Route path='/professor/dashboard' element={<TeacherDashboard />} />
      <Route path='professor/alunos' element={<TeacherStudents />} />
      <Route path='professor/relatorios' element={<TeacherReports />} />
      <Route path='/professor/tarefas' element={<TeacherTasks />} />
      <Route path='/professor/mensagens' element={<TeacherMessages />} />
      <Route path='/professor/dificuldades' element={<TeacherDifficulties />} />
    </Routes>
  )
}

export default App