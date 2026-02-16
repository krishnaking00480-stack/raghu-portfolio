// Mobile Menu
const toggle=document.querySelector('.menu-toggle');
const navLinks=document.querySelector('.nav-links');
toggle.addEventListener('click',()=>{
navLinks.style.display=navLinks.style.display==="flex"?"none":"flex";
});

// Typing Effect
const texts=["AI & Data Science Student","Automation Developer","IoT System Architect"];
let i=0,j=0,isDeleting=false;
const typing=document.getElementById("typing");

function type(){
if(!isDeleting && j<=texts[i].length){
typing.textContent=texts[i].substring(0,j++);
}
if(isDeleting && j>=0){
typing.textContent=texts[i].substring(0,j--);
}
if(j===texts[i].length) isDeleting=true;
if(j===0 && isDeleting){
isDeleting=false;
i=(i+1)%texts.length;
}
setTimeout(type,100);
}
type();

// AOS
AOS.init();

// Modal
function openModal(id){

const body=document.getElementById("modal-body");

if(id==="p1"){
body.innerHTML=`
<h2>Lead Management Automation using n8n</h2>

<h3>Problem Statement</h3>
<p>
Manual lead collection from web forms caused delays, data duplication,
and inconsistent email responses. The business required a centralized,
automated system to manage incoming leads efficiently.
</p>

<h3>System Architecture</h3>
<p>
Form Submission → Webhook Trigger → Google Sheets Storage →
Filter & Switch Logic → Gmail Auto Response → Internal Notification
</p>

<h3>Workflow Breakdown</h3>
<ul>
<li><strong>Webhook Trigger:</strong> Captures form data in real-time.</li>
<li><strong>Google Sheets Node:</strong> Stores lead data for CRM tracking.</li>
<li><strong>Filter Node:</strong> Validates email and country conditions.</li>
<li><strong>Switch Node:</strong> Routes business/personal leads differently.</li>
<li><strong>Gmail Node:</strong> Sends customized automated email.</li>
<li><strong>Merge Node:</strong> Combines flow outputs before final notification.</li>
</ul>

<h3>Technologies Used</h3>
<p>n8n, Gmail API, Google Sheets API, Webhooks, JavaScript Expressions</p>

<h3>Impact</h3>
<p>
Reduced manual effort by automating 100% of lead handling process.
Improved response time and eliminated human error in data entry.
</p>
`;
}

if(id==="p2"){
body.innerHTML=`
<h2>Slack Message Automation using PHP & Slack Web API</h2>

<h3>Objective</h3>
<p>
To develop a web-based interface capable of sending Slack messages
to channels or direct users using Slack Web API without manual login.
</p>

<h3>System Flow</h3>
<p>
User Form Input → PHP Backend Processing → Slack API HTTP POST →
Message Delivered to Channel / DM
</p>

<h3>Implementation Details</h3>
<ul>
<li><strong>Frontend:</strong> HTML form with dynamic field toggling (Channel/DM).</li>
<li><strong>Backend:</strong> PHP script handling POST request.</li>
<li><strong>API Integration:</strong> Slack Web API using secure Bot Token.</li>
<li><strong>Authentication:</strong> Bearer token authorization header.</li>
<li><strong>Communication:</strong> cURL used for HTTP POST request.</li>
</ul>

<h3>Security Considerations</h3>
<p>
API tokens stored securely and not exposed in frontend.
Validated input fields before API call execution.
</p>

<h3>Use Cases</h3>
<p>
Automated alerts, system notifications, support team updates,
form-based Slack notifications.
</p>
`;
}

if(id==="p3"){
body.innerHTML=`
<h2>IoT-Based Accident Detection & Emergency Alert System</h2>

<h3>Concept Overview</h3>
<p>
An AI-powered road monitoring system that detects vehicle crashes
from CCTV feeds and automatically alerts emergency services.
</p>

<h3>Architecture</h3>
<p>
CCTV Camera → Edge AI Device (YOLO Model) →
Backend Server → Google Maps API →
Nearest Ambulance Detection → Twilio SMS Alert
</p>

<h3>Technical Breakdown</h3>
<ul>
<li><strong>Object Detection:</strong> YOLOv5 model trained for accident scenarios.</li>
<li><strong>Image Processing:</strong> OpenCV used for frame extraction & analysis.</li>
<li><strong>Edge Processing:</strong> Raspberry Pi / Jetson Nano for real-time inference.</li>
<li><strong>Backend Server:</strong> Flask/Node server for event handling.</li>
<li><strong>Location Services:</strong> Google Maps API for nearest hospital search.</li>
<li><strong>Alert System:</strong> Twilio API for SMS & emergency notifications.</li>
</ul>

<h3>Database Design</h3>
<p>
Table: accident_log  
Fields: accident_id, timestamp, location, detected_by, alert_sent, response_time
</p>

<h3>Impact</h3>
<p>
Automates emergency detection, reduces response time,
and minimizes dependency on manual reporting.
Potential real-world life-saving application.
</p>
`;
}

document.getElementById("modal").style.display="block";
}


function closeModal(){
document.getElementById("modal").style.display="none";
}

// AI Background
const canvas=document.getElementById("bg-animation");
const ctx=canvas.getContext("2d");
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let particles=[];
for(let i=0;i<80;i++){
particles.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
r:Math.random()*2,
dx:(Math.random()-0.5),
dy:(Math.random()-0.5)
});
}

function animate(){
ctx.clearRect(0,0,canvas.width,canvas.height);
particles.forEach(p=>{
ctx.beginPath();
ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
ctx.fillStyle="#3b82f6";
ctx.fill();
p.x+=p.dx;
p.y+=p.dy;
if(p.x<0||p.x>canvas.width)p.dx*=-1;
if(p.y<0||p.y>canvas.height)p.dy*=-1;
});
requestAnimationFrame(animate);
}
animate();
