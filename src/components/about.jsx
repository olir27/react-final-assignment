import '../style.css/about.css'
import {Link} from 'react-router-dom'
import img from '../assets/uki1.png'

export default function About(){
    return(
        <>
        <div id="about">
            <div id="text-image">
               <img src={img} alt="" id="about-image"></img>
               <div>
                <div id="abouttext">About our UKI</div>
                <h1 style={{marginLeft:"40px"}}>Uki Technology School, an initiative by Yarl IT Hub, offers scholarship-based and part-time accelerator programs <br></br> designed to equip students with in-demand tech skills.<br></br> The programs specifically target students in the Northern Province of Sri Lanka who have completed <br></br> their Advanced Level (A/L) examinations but lack access to university or vocational training opportunities.
                <br></br><br></br>At Uki, we go beyond technical education. Our programs are designed to prepare students for the modern <br></br>tech industry with a well-rounded curriculum that includes Programming, Business and Entrepreneurship<br></br> Skiils and Mentorship.
                <br></br><br></br>If you’re ready to kickstart your journey in IT, Uki Technology School is here to help you transform your potential into a thriving career.</h1>
               </div>
               
            </div>
        </div>

        <div id="card">
                <div id="sociallogo">
                     <div style={{display:"flex"}} id="logoss">
                         <Link to="https://www.facebook.com/uki.life" ><img src="src/assets/face book.jpg" alt="" style={{margin:"15px",borderRadius:"40px"}} id="logo1"></img></Link>
                         <Link to="https://www.instagram.com/growwithuki_kilinochchi/"><img src="src/assets/insaa.jpeg" alt="" style={{margin:"15px",borderRadius:"40px"}} id="logo2"></img></Link>
                         <Link to="https://www.linkedin.com/company/ukilife/"><img src="src/assets/linkdin.png" alt="" style={{margin:"15px",borderRadius:"40px"}} id="logo3"></img></Link>
                         <Link to="https://www.youtube.com/@uki_technology_school"><img src="src/assets/youtube.jpg" alt="" style={{margin:"15px",borderRadius:"40px"}} id="logo4"></img></Link>
                     </div>
                   
                </div>

              <div id="courses">
                    <h1 className="course" style={{marginBottom:"15px",fontSize:"30px",textAlign:"center",color:"deeppink"}}>Courses</h1>
                    <ul style={{fontSize:"20px",textAlign:"center"}}>
                    <li style={{marginBottom:"5px"}}>Full Stack Web Development</li>
                    <li style={{marginBottom:"5px"}}>Full Stack Web Development - Online</li>
                    <li style={{marginBottom:"5px"}}>Python: A Beginners Guide</li>
                    <li style={{marginBottom:"5px"}}>Cloud Computing with AWS</li>
                    <li style={{marginBottom:"5px"}}>Data Science</li>
                    </ul>
              </div>

                <div id="centers">
                    <h1 style={{marginLeft:"10px",marginBottom:"15px",fontSize:"30px",textAlign:"center",color:"deeppink"}}>Centers</h1>
                    <ul style={{fontSize:"20px",textAlign:"center"}}>
                        <li style={{marginBottom:"5px"}}>Jaffna</li>
                        <li style={{marginBottom:"5px"}}>Kilinochchi</li>
                        <li style={{marginBottom:"5px"}}>Vavuniya</li>
                        <li style={{marginBottom:"5px"}}>Mannar-coming soon</li>
                        <li style={{marginBottom:"5px"}}>Online</li>
                    </ul>
                </div>

       </div>
        </>
    )
}