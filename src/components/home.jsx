import { Link } from "react-router-dom";

export default function () {
    return (
        <>  <div id="home">
            <div class="main1">
                <img src="src/assets/ukki.png" id="image"></img>
                <div>
                    <h1 class="heading">Welcome To <br></br> UKI TECHNOLOGY SCHOOL </h1>
                    <h1 id="about">Uki Technology School is a Yarl IT Hub initiative in Sri Lanka that provides intensive, <br></br>outcome-based training programs for youth, especially those in the Northern Province,<br></br> to launch careers in the tech industry or become entrepreneurs.</h1>
                    <div id="mainbtn">
                        <button id="btn1" style={{ marginLeft: "60px" }}>Full Stack Web Development</button>
                        <button id="btn2" style={{ marginLeft: "70px" }}>Digital Marketing</button>
                        <button id="btn3" style={{ marginLeft: "70px" }}>Project Management</button>
                    </div>
                    <div id="uki" >
                        <Link to="src/components/student.jsx"><button id="studentss">Uki Students - Kilinochchi </button></Link>
                    </div>
                    
                </div>
            </div>

            <hr></hr>

            {/*  */}
            <div id="logos">
                 <div style={{display:"flex"}}>
                    <img src="src/assets/class.jpg" alt="" id="img1"></img>
                    <div>
                         <h2 style={{marginTop:"40px",color:"navy"}}>Courses</h2>
                         <h1 style={{fontSize:"30px",color:"rgba(207, 15, 73, 1)"}}>5+</h1>
                    </div>
                   
                 </div>
                 <div style={{display:"flex",marginLeft:"90px"}}>
                    <img src="src/assets/cenn.png" alt="" id="img2"></img>
                    <div>
                        <h2 style={{marginTop:"40px",color:"navy"}}>Centers</h2>
                        <h1 style={{fontSize:"30px",color:"rgba(207, 15, 73, 1)"}}>3+</h1>
                    </div>
                    
                 </div>
                 <div style={{display:"flex",marginLeft:"90px"}}>
                    <img src="src/assets/graaaaaa.jpg" alt="" id="img3"></img>
                    <div>
                         <h2 style={{marginTop:"40px",color:"navy"}}>Graduates</h2>
                         <h1 style={{fontSize:"30px",color:"rgba(207, 15, 73, 1)"}}>700+</h1>
                    </div>
                   
                 </div>
                 <div style={{display:"flex",marginLeft:"90px"}}>
                    <img src="src/assets/startup.png" alt="" id="img4"></img>
                    <div>
                         <h2 style={{marginTop:"40px",color:"navy"}}>Startups</h2>
                         <h1 style={{fontSize:"30px",color:"rgba(207, 15, 73, 1)"}}>15+</h1>
                    </div>
                   
                 </div>
                
                
            </div>

            {/* card */}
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

        </div>

        </>
    )
}