<template>
  <div class="home">

    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <h1>Hello, I'm Phalla 👋</h1>
        <h2>Frontend & Backend Developer</h2>
        <p>
          Passionate about creating beautiful, user-friendly, and efficient web applications.
        </p>

        <div class="buttons">
          <router-link to="/project" class="btn">View Projects</router-link>
          <router-link to="/about" class="btn-outline">About Me</router-link>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="features">
      <div class="card">
        <h3>💻 Web Development</h3>
        <p>
          Build responsive and modern websites using Vue.js, JavaScript, and CSS.
        </p>
      </div>

      <div class="card">
        <h3>⚙ Backend Development</h3>
        <p>
          Create APIs and server-side applications with Node.js and databases.
        </p>
      </div>

      <div class="card">
        <h3>🚀 Problem Solving</h3>
        <p>
          Develop efficient solutions and clean architectures for scalable applications.
        </p>
      </div>
    </section>

    <!-- Recent Projects -->
    <section class="project">
      <h2>Recent Projects</h2>

      <div class="project-list">
        <div class="project-card">
          <h3>Mr.Fixer Application</h3>
          <p>React, Node.js, MySQL</p>
        </div>

        <div class="project-card">
          <h3>Note Taker Application</h3>
          <p>HTML, CSS, JavaScript</p>
        </div>

        <div class="project-card">
          <h3>Car Rental Application</h3>
          <p>HTML, CSS, JavaScript</p>
        </div>
      </div>
    </section>

  </div>
</template>

<style scoped>
*{
  margin:0;
  padding:0;
  box-sizing:border-box;
  font-family:'Segoe UI', sans-serif;
}

.home{
  min-height:100vh;
  background:linear-gradient(to right,#0f172a,#1e293b);
  color:white;
}

/* Hero */
.hero{
  display:flex;
  justify-content:center;
  align-items:center;
  text-align:center;
  padding:120px 20px;
}

.hero h1{
  font-size:60px;
  margin-bottom:20px;
}

.hero h2{
  color:#38bdf8;
  margin-bottom:20px;
}

.hero p{
  max-width:700px;
  margin:auto;
  line-height:1.8;
  color:#d1d5db;
}

.buttons{
  margin-top:40px;
}

.btn,
.btn-outline{
  padding:14px 28px;
  border-radius:10px;
  text-decoration:none;
  margin:10px;
  display:inline-block;
  transition:0.3s;
}

.btn{
  background:#38bdf8;
  color:white;
}

.btn:hover{
  background:#0284c7;
}

.btn-outline{
  border:2px solid #38bdf8;
  color:#38bdf8;
}

.btn-outline:hover{
  background:#38bdf8;
  color:white;
}

/* Features */
.features{
  width:90%;
  margin:auto;
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
  gap:30px;
  padding-bottom:80px;
}

.card{
  background:rgba(255,255,255,0.08);
  padding:30px;
  border-radius:20px;
  backdrop-filter:blur(8px);
  transition:0.3s;
}

.card:hover{
  transform:translateY(-10px);
}

.card h3{
  color:#38bdf8;
  margin-bottom:15px;
}

.card p{
  color:#d1d5db;
  line-height:1.7;
}

/* Projects */
.projects{
  width:90%;
  margin:auto;
  padding:80px 0;
}

.projects h2{
  text-align:center;
  margin-bottom:40px;
  font-size:40px;
}

.project-list{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(300px,1fr));
  gap:25px;
}

.project-card{
  background:white;
  color:black;
  padding:30px;
  border-radius:20px;
  box-shadow:0 10px 30px rgba(0,0,0,0.3);
  transition:0.3s;
}

.project-card:hover{
  transform:scale(1.05);
}

.project-card h3{
  color:#0284c7;
  margin-bottom:15px;
}

/* Responsive */
@media(max-width:768px){

.hero h1{
  font-size:40px;
}

.projects h2{
  font-size:30px;
}

}
</style>

