<template>
  <div class="projects-page">

    <h1>My Projects</h1>
    <p class="subtitle">
      Here are some projects I have worked on.
    </p>

    <div class="projects-container">

      <router-link to="/project/1" class="card">
        <h2>📝 Note Taker</h2>
        <p>
          A web application for organizing and managing notes efficiently.
        </p>
        <span>HTML • CSS • JavaScript</span>
      </router-link>

      <router-link to="/project/2" class="card">
        <h2>🚗 Car Rental</h2>
        <p>
          An online car booking system that allows users to reserve vehicles.
        </p>
        <span>HTML • CSS • JavaScript</span>
      </router-link>

      <router-link to="/project/3" class="card">
        <h2>🔧 Mr.Fixer</h2>
        <p>
          A service booking application connecting users with technicians.
        </p>
        <span>React • Node.js • MySQL</span>
      </router-link>

    </div>

  </div>
</template>

<style scoped>
*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:'Segoe UI',sans-serif;
}

.projects-page{
    min-height:100vh;
    background:linear-gradient(135deg,#0f172a,#1e293b);
    padding:80px 10%;
    color:white;
}

h1{
    text-align:center;
    font-size:50px;
    color:#38bdf8;
    margin-bottom:15px;
}

.subtitle{
    text-align:center;
    color:#d1d5db;
    margin-bottom:50px;
}

.projects-container{
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(300px,1fr));
    gap:30px;
}

.card{
    text-decoration:none;
    background:rgba(255,255,255,0.08);
    color:white;
    padding:30px;
    border-radius:20px;
    backdrop-filter:blur(10px);
    transition:.3s;
    box-shadow:0 8px 20px rgba(0,0,0,.2);
}

.card:hover{
    transform:translateY(-10px);
    background:rgba(56,189,248,.15);
}

.card h2{
    color:#38bdf8;
    margin-bottom:20px;
}

.card p{
    line-height:1.8;
    margin-bottom:20px;
    color:#d1d5db;
}

.card span{
    color:#94a3b8;
}

@media(max-width:768px){

h1{
    font-size:38px;
}

}
</style>