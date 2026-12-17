import CareerChat from "./components/CareerChat";
import DigitalTwinInvite from "./components/DigitalTwinInvite";

const career = [
  {
    period: "OCT 2021 — PRESENT",
    role: "Data Engineer",
    company: "5CA · Utrecht, Netherlands",
    note: "Lead Databricks-to-Microsoft Fabric migrations and design Bronze, Silver, and Gold data layers. Optimised Spark jobs to cut runtimes by up to 80% and improved Lakehouse practices to reduce storage use by around 40%.",
    current: true,
  },
  {
    period: "JUN 2020 — JUL 2021",
    role: "Data Engineer",
    company: "getINNOtized GmbH · Accra, Ghana",
    note: "Built end-to-end pipelines from Azure Blob Storage into Synapse and PostgreSQL. Automated workflows with Data Factory and Logic Apps; used Databricks and Spark to scale processing.",
  },
  {
    period: "MAR 2020 — JUN 2020",
    role: "Data Science Tutor",
    company: "Developer in Vogue · Accra, Ghana",
    note: "Delivered practical training in Python, SQL, Pandas, Matplotlib, data analysis, and relational database design. Guided learners in Git and GitHub collaboration.",
  },
];

const focusAreas = [
  ["01", "Microsoft Fabric & lakehouse migration"],
  ["02", "Production pipelines & orchestration"],
  ["03", "Python · SQL · PySpark · Delta Lake"],
  ["04", "Data quality · modeling · CI/CD"],
  ["05", "Agentic AI · vibe coding · rapid prototyping"],
];

const credentials = [
  "Microsoft Certified: Fabric Data Engineer Associate",
  "Microsoft Certified: Fabric Analytics Engineer Associate",
  "Microsoft Certified: Azure Data Scientist Associate",
  "Microsoft Certified: Azure Fundamentals",
  "Microsoft Applied Skills: Accelerate AI-assisted development by using GitHub Copilot",
  "Databricks Unified Data Analytics Essentials",
  "Databricks Data Lakes Essentials",
  "Applied Data Science Lab · WorldQuant University",
  "McKinsey Forward Program",
];

const education = [
  "BSc Information Technology · University of Cape Coast · 2014–2017",
  "ALX-T Data Analyst Nanodegree · Udacity · 2022",
  "AI Programming with Python Nanodegree · Udacity · 2021",
];

export default function Home() {
  return (
    <main>
      <nav className="nav shell" aria-label="Main navigation">
        <a className="wordmark" href="#top" aria-label="Adam Abdul-Ganew Tendaana, home">
          <span className="mark">A<span>.</span></span><span className="wordmark-name">ADAM ABDUL-GANEW TENDAANA</span>
        </a>
        <div className="nav-links"><a href="#about">About</a><a href="#journey">Journey</a><a href="#digital-twin">Digital twin</a><a href="#portfolio">Portfolio</a><a href="/Adam-Abdul-Ganew-Tendaana-CV.docx" download>Download CV ↓</a></div>
        <a className="nav-cta" href="mailto:ganewtendaana@hotmail.com">Let’s talk <span>↗</span></a>
      </nav>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"/> DATA PLATFORMS · AI-ASSISTED BUILDING</div>
          <h1>Engineering data<br/>for <em>what’s next.</em></h1>
          <p className="hero-sub">I’m <strong>Adam Abdul-Ganew Tendaana</strong> — a data engineer building enterprise platforms and analytics-ready products, now exploring agentic AI and vibe coding to turn ideas into useful software.</p>
          <div className="hero-actions">
            <a className="button button-light" href="#about">Explore my work <span>↓</span></a>
            <a className="text-link" href="https://www.linkedin.com/in/adam-abdul-ganew-tendaana-07630b41" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a>
            <a className="text-link" href="/Adam-Abdul-Ganew-Tendaana-CV.docx" download>Download CV <span>↓</span></a>
          </div>
          <div className="hero-meta"><span>6+ YEARS IN DATA</span><span>GHANA · GLOBAL TEAMS</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract portrait illustration">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/><div className="sun"/>
          <div className="portrait"><div className="portrait-head"/><div className="portrait-neck"/><div className="portrait-body"/><div className="portrait-cut"/></div>
          <div className="art-label label-top">DATA × INTELLIGENCE</div><div className="art-label label-bottom">ENGINEERED FOR IMPACT <span>✳</span></div><div className="vertical-note">ADAM ABDUL-GANEW TENDAANA / 2026</div>
        </div>
        <div className="hero-index"><span>SCROLL TO EXPLORE</span><span className="index-line"/></div>
      </section>

      <section className="intro section shell" id="about">
        <div className="section-tag"><span>01</span> ABOUT ADAM</div>
        <div className="intro-content">
          <h2>Building data platforms that make <em>better answers possible.</em></h2>
          <div className="intro-text">
            <p>I’m a data engineer with 6+ years of experience designing, building, and operating production data platforms. My work spans Microsoft Fabric, Azure, Databricks, Python, SQL, Spark, and Delta Lake — from source integration through curated analytics models.</p>
            <p>I like owning a problem end to end: understanding the need, shaping a reliable solution, and improving it in production. I also use agentic AI and vibe coding workflows to prototype and iterate quickly, with engineering judgement guiding the result.</p>
            <a className="arrow-link" href="https://www.linkedin.com/in/adam-abdul-ganew-tendaana-07630b41" target="_blank" rel="noreferrer">Connect on LinkedIn <span>↗</span></a>
          </div>
        </div>
        <div className="stats">
          <div><strong>6+</strong><span>YEARS IN DATA ENGINEERING</span></div>
          <div><strong>80%</strong><span>FASTER PIPELINES, UP TO</span></div>
          <div><strong>~40%</strong><span>LESS LAKEHOUSE STORAGE</span></div>
        </div>
      </section>

      <DigitalTwinInvite />

      <section className="journey section" id="journey">
        <div className="shell">
          <div className="section-tag"><span>02</span> THE CAREER JOURNEY</div>
          <div className="journey-heading"><h2>Building the systems<br/>behind <em>better answers.</em></h2><p>From teaching data fundamentals to modernising enterprise platforms, each chapter has moved closer to dependable data products at scale.</p></div>
          <div className="timeline">
            {career.map((item, i) => <article className={`career-row${item.current ? " current" : ""}`} key={`${item.period}-${item.role}`}>
              <div className="career-year">{item.period}</div><div className="career-marker"><span>{String(i + 1).padStart(2, "0")}</span></div>
              <div className="career-details"><div><h3>{item.role}</h3><div className="company">{item.company}{item.current && <span className="current-label">CURRENT</span>}</div></div><p>{item.note}</p><span className="career-arrow">↗</span></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="capabilities section shell" id="capabilities">
        <div className="section-tag"><span>03</span> HOW I WORK</div>
        <div className="cap-layout"><h2>Reliable data.<br/><em>Real-world</em><br/>momentum.</h2>
          <div className="cap-right"><p>I connect dependable platform engineering with newer AI-assisted workflows. Agentic AI and vibe coding help me explore solutions and move from an idea to a working prototype faster, with engineering judgement guiding the result.</p>
            <div className="cap-list">{focusAreas.map(([number, item]) => <div key={number}><span>{number}</span><strong>{item}</strong><span>↗</span></div>)}</div>
          </div>
        </div>
        <div className="tool-strip"><span className="tool-label">TOOLS IN THE FLOW</span><div>Microsoft Fabric <i/> Azure Data Factory <i/> Databricks <i/> Apache Spark <i/> Delta Lake <i/> Synapse <i/> Python <i/> SQL <i/> Power BI <i/> Git &amp; Azure DevOps</div></div>
      </section>

      <section className="work-band" id="portfolio">
        <div className="shell work-inner">
          <div className="work-copy"><div className="section-tag"><span>04</span> PORTFOLIO</div><h2>Proof lives<br/>in the <em>details.</em></h2><p>Project write-ups are taking shape. Until then, explore my code or get in touch to discuss data platforms, Fabric migrations, and AI-assisted builds.</p><div className="work-actions"><a className="button button-dark" href="https://github.com/Kusbyteen" target="_blank" rel="noreferrer">Visit GitHub <span>↗</span></a><a className="text-link" href="mailto:ganewtendaana@hotmail.com">Ask about my work <span>↗</span></a></div></div>
          <div className="work-card"><div className="card-top"><span>SELECTED WORK / 001</span><span>CASE STUDIES SOON</span></div><div className="card-graphic"><div className="graphic-grid"/><div className="graphic-spark">✳</div><div className="graphic-type">FROM<br/>DATA<br/><em>TO IMPACT.</em></div><div className="graphic-caption">PIPELINES · PLATFORMS<br/>PRACTICAL OUTCOMES.</div></div><div className="card-footer"><span>DATA ENGINEERING</span><span>2020 — ∞</span></div></div>
        </div>
      </section>

      <section className="credentials section shell" id="credentials">
        <div className="section-tag"><span>05</span> CERTIFICATIONS &amp; EDUCATION</div>
        <div className="credentials-layout"><div><h2>Grounded in<br/><em>continuous learning.</em></h2><p className="credential-intro">Microsoft, Databricks, and university training underpin the work — with new tools and approaches always in motion.</p></div>
          <div className="credentials-content"><div className="credential-group"><h3>MICROSOFT CERTIFICATIONS &amp; APPLIED SKILLS</h3><div className="credential-list">{credentials.slice(0, 5).map((item, i) => <div key={item}><span>{String(i + 1).padStart(2, "0")}</span><p>{item}</p><b>↗</b></div>)}</div></div>
            <div className="credential-group"><h3>EDUCATION &amp; PROFESSIONAL DEVELOPMENT</h3><div className="credential-list">{[...education, ...credentials.slice(5)].map((item, i) => <div key={item}><span>{String(i + 1).padStart(2, "0")}</span><p>{item}</p><b>↗</b></div>)}</div></div>
          </div>
        </div>
        <div className="languages"><span>LANGUAGES</span><div>English <small>PROFESSIONAL</small></div><div>Arabic <small>PROFESSIONAL</small></div><div>French <small>ELEMENTARY</small></div></div>
      </section>

      <footer className="footer shell">
        <div className="section-tag"><span>06</span> YOUR NEXT DATA CHALLENGE?</div>
        <div className="footer-main"><h2>Let’s make data<br/><em>matter.</em></h2><a className="footer-email" href="mailto:ganewtendaana@hotmail.com">ganewtendaana@hotmail.com <span>↗</span></a></div>
        <div className="footer-bottom"><a className="wordmark" href="#top"><span className="mark">A<span>.</span></span><span className="wordmark-name">ADAM ABDUL-GANEW TENDAANA</span></a><span>© 2026 ADAM ABDUL-GANEW TENDAANA</span><div><a href="/Adam-Abdul-Ganew-Tendaana-CV.docx" download>DOWNLOAD CV ↓</a><a href="https://www.linkedin.com/in/adam-abdul-ganew-tendaana-07630b41" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href="#top">BACK TO TOP ↑</a></div></div>
      </footer>
      <CareerChat />
    </main>
  );
}
