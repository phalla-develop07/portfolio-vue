<template>
  <div class="about">

    <!-- Header -->
    <section class="hero">
      <h1>About Me</h1>
      <p>
        Passionate about building modern, responsive, and user-friendly web applications.
      </p>
    </section>

    <!-- About Content -->
    <section class="content">

      <div class="card">
        <h2>👨‍💻 Who Am I?</h2>
        <p>
          Hello! I'm Phalla, a software developer passionate about web development.
          I enjoy creating beautiful interfaces and developing efficient backend systems.
        </p>
      </div>

      <div class="card">
        <h2>🎯 My Goal</h2>
        <p>
          My goal is to become a professional Full Stack Developer and build applications
          that solve real-world problems and improve people's lives.
        </p>
      </div>

      <div class="card">
        <h2>🚀 Skills</h2>
        <div class="skills">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>Vue.js</span>
          <span>Node.js</span>
          <span>Express.js</span>
          <span>MySQL</span>
          <span>Git & GitHub</span>
        </div>
      </div>

      <div class="card">
        <h2>🌱 Currently Learning</h2>
        <p>
          I am currently improving my knowledge of Vue.js, Node.js, REST APIs,
          database design, and software architecture.
        </p>
      </div>

    </section>

  </div>
</template>

<style scoped>
*{
  margin:0;
  padding:0;
  box-sizing:border-box;
  font-family:'Segoe UI',sans-serif;
}

.about{
  min-height:100vh;
  background:linear-gradient(135deg,#0f172a,#1e293b);
  color:white;
}

.hero{
  text-align:center;
  padding:100px 20px 50px;
}

.hero h1{
  font-size:55px;
  color:#38bdf8;
  margin-bottom:20px;
}

.hero p{
  color:#d1d5db;
  font-size:18px;
}

.content{
  width:90%;
  max-width:1100px;
  margin:auto;
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(350px,1fr));
  gap:30px;
  padding-bottom:80px;
}

.card{
  background:rgba(255,255,255,0.08);
  padding:30px;
  border-radius:20px;
  backdrop-filter:blur(10px);
  box-shadow:0 8px 20px rgba(0,0,0,.2);
  transition:.3s;
}

.card:hover{
  transform:translateY(-10px);
}

.card h2{
  color:#38bdf8;
  margin-bottom:20px;
}

.card p{
  line-height:1.8;
  color:#d1d5db;
}

.skills{
  display:flex;
  flex-wrap:wrap;
  gap:12px;
}

.skills span{
  background:#38bdf8;
  color:white;
  padding:10px 18px;
  border-radius:30px;
}

@media(max-width:768px){

.hero h1{
  font-size:40px;
}

.content{
  grid-template-columns:1fr;
}

}
</style>