import StudentProfile from './StudentProfile.jsx'
import CourseDetails from './CourseDetails.jsx'
import './App.css'

const App = () => {
  return (
    <div className="app">
      <h1>Student Dashboard</h1>
      <div className="cards">
        <StudentProfile />
        <CourseDetails />
      </div>
    </div>
  )
}

export default App