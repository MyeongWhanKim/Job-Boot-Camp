import './style.css'

document.querySelector('#app').innerHTML = `
  <main class="container">
    <section class="hero card">
      <p class="badge">Frontend Bootcamp 1st Week</p>
      <h1>안녕하세요, 김명환 입니다 👋</h1>
      <p class="intro">
        백엔드, 프론트 모두 가능한 풀스택 개발자를 목표로 공부하고 있습니다.
        최근에는 AI도 공부하고 있습니다.
      </p>
      <a class="github" href="https://github.com/MyeongWhanKim/Job-Boot-Camp" target="_blank">
        GitHub 보러가기
      </a>
    </section>

    <section class="card">
      <h2>About Me</h2>
      <p>
        새로운 기술을 배우는 것에 많은 관심과 흥미를 갖고, 문제를 하나씩 해결해 나가는 과정에서 성장하고 있습니다.
        이번 부트캠프를 통해 프론트의 직무를 제대로 체험해보고 싶습니다.
      </p>
    </section>

    <section class="card">
      <h2>Tech Stack</h2>
      <div class="skills">
        <span>HTML</span>
        <span>CSS</span>
        <span>Python</span>
        <span>Java</span>
        <span>C</span>
      </div>
    </section>

    <section class="card">
      <h2>Goals</h2>
      <ul>
        <li>프론트엔드 개발 경험치 UP</li>
        <li>GitHub를 활용한 Repository 경험 쌓기</li>
        <li>나만의 포트폴리오 프로젝트 만들기</li>
        <li>꾸준히 성장하는 개발자 되기</li>
      </ul>
    </section>
    <section class="card">
      <h2>📌 Experience</h2>
      <ul>
        <li>✔ JSP Web Project</li>
        <li>✔ Computer Vision</li>
        <li>✔ Sign Language AI</li>
    </section>
  </main>
`