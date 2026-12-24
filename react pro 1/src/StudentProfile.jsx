import prof from './assets/prof.jpeg'

const StudentProfile = () => {
    return (
        <div className="card">
           <img className='image' src={prof} alt="nayab" />
            <h2>Nayab Abubakr</h2>
            <p>Roll No: 879657</p>
            <p>Email: bakrusi@yopmail.com</p>
        </div>
    )
}

export default StudentProfile