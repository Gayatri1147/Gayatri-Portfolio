import React from "react";
import ReactDOM from "react-dom/client";
import { Mail, Phone, Linkedin, Github, ArrowUpRight, Download, Database, BarChart3, Code2, FileSpreadsheet } from "lucide-react";
import "./styles.css";

const skills = [
  ["Python", "Pandas • NumPy • Matplotlib • Seaborn", Code2],
  ["SQL", "Joins • CTEs • Subqueries • Window Functions", Database],
  ["Power BI", "DAX • Data Modeling • KPI Dashboards", BarChart3],
  ["Advanced Excel", "Pivot Tables • Power Query • XLOOKUP", FileSpreadsheet],
  ["Databases", "PostgreSQL • MySQL", Database],
  ["Visualization", "Power BI • Tableau", BarChart3],
  ["R", "Data Cleaning • Transformation • Statistics", Code2],
  ["Analytics", "EDA • KPI Analysis • Data Validation", BarChart3]
];

const experience = [
  {
    date: "Oct 2024 – Present",
    role: "Data Analyst",
    company: "Midbrains Technologies, Pune",
    bullets: [
      "Collected, cleaned, and transformed data using SQL, Excel, and ETL processes.",
      "Performed Exploratory Data Analysis using Python to identify trends, patterns, and anomalies.",
      "Designed 10+ Power BI dashboards that reduced reporting time by 30%.",
      "Optimized complex SQL queries using joins, CTEs, subqueries, and window functions.",
      "Built Power BI data models using DAX measures and calculated columns.",
      "Automated data cleaning, validation, and reporting workflows using Python and Excel."
    ]
  },
  {
    date: "Mar 2023 – Sep 2024",
    role: "Database Associate",
    company: "Ampcus Tech Pvt Ltd, Nashik",
    bullets: [
      "Managed large volumes of structured data while maintaining accuracy and data integrity.",
      "Performed data validation, cleansing, and quality checks.",
      "Generated recurring and ad-hoc reports using Advanced Excel.",
      "Extracted and processed data from multiple sources for reporting and analysis.",
      "Automated reporting processes using Excel to reduce manual effort."
    ]
  },
  {
    date: "Oct 2020 – Jan 2023",
    role: "Technical Support Engineer",
    company: "Microtech Computers, Nashik",
    bullets: [
      "Managed IT support for 100+ users, resolving hardware, software, and network issues.",
      "Installed and configured systems to ensure smooth business operations."
    ]
  },
  {
    date: "Apr 2015 – Sep 2020",
    role: "Customer Relationship Executive (CRE)",
    company: "Ujjwal Agencies, Nashik",
    bullets: [
      "Handled customer queries, complaints, and service requests efficiently.",
      "Maintained customer records and ensured high service satisfaction."
    ]
  }
];

const projects = [
  {
    number: "01",
    title: "Logistics & Delivery Performance Analysis",
    tags: ["SQL", "Python", "Power BI"],
    text: "Extracted shipment and delivery data using SQL, cleaned and analyzed it with Python, and developed Power BI dashboards for on-time delivery, delay rates, and operational bottlenecks."
  },
  {
    number: "02",
    title: "Life Care Healthcare Data Analysis",
    tags: ["SQL", "Python", "Power BI"],
    text: "Analyzed patient, doctor, and billing data, handled missing values, studied patient and revenue trends, and built dashboards for admissions, patients, and revenue performance."
  },
  {
    number: "03",
    title: "Kohinoor-Real Estate Analysis",
    tags: ["SQL", "Python", "Power BI"],
    text: "Analyzed sales and customer data, identified sales trends and anomalies, and created dashboards for revenue, profit, category performance, and customer behavior."
  }
];

function App() {
  return (
    <div className="app">
      <header className="nav">
        <a className="brand" href="#home">GAYATRI<span>.</span></a>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="nav-btn" href="mailto:gayatrigaikwad2011@gmail.com">Let's talk <ArrowUpRight size={16}/></a>
      </header>

      <main>
        <section id="home" className="hero section">
          <div className="hero-copy">
            <p className="eyebrow">DATA ANALYST • PUNE, INDIA</p>
            <h1>Turning <em>data</em><br/>into decisions.</h1>
            <p className="lead">
              Results-driven Data Analyst with around 2 years of experience in SQL,
              Power BI, Python, and Advanced Excel.
            </p>
            <div className="hero-actions">
              <a className="primary" href="#projects">View projects <ArrowUpRight size={17}/></a>
              <a className="secondary" href="#contact">Contact me</a>
              <a className="secondary resume-btn" href="/Gayatri_Gaikwad_Resume.pdf" download>
                <Download size={16}/> Resume
              </a>
            </div>
          </div>
          <div className="hero-art">
            <div className="orb orb-one"></div>
            <div className="orb orb-two"></div>
            <div className="dashboard">
              <div className="dash-top">
                <span>ANALYTICS OVERVIEW</span>
                <span className="dot"></span>
              </div>
              <div className="metric-grid">
                <div><small>POWER BI</small><strong>10+</strong></div>
                <div><small>REPORTING</small><strong>30%</strong></div>
              </div>
              <div className="chart">
                <span style={{height:"35%"}}></span>
                <span style={{height:"55%"}}></span>
                <span style={{height:"43%"}}></span>
                <span style={{height:"75%"}}></span>
                <span style={{height:"62%"}}></span>
                <span style={{height:"92%"}}></span>
                <span style={{height:"78%"}}></span>
              </div>
              <div className="dash-labels"><span>JAN</span><span>MAR</span><span>MAY</span><span>JUL</span></div>
            </div>
          </div>
        </section>

        <section id="about" className="section about">
          <div className="section-head">
            <span>01 / ABOUT</span>
            <h2>Professional<br/><i>profile.</i></h2>
          </div>
          <div className="about-content">
            <p className="big-copy">
              Proficient in data extraction, cleaning, transformation, modeling,
              and visualization to build interactive dashboards and generate
              actionable business insights.
            </p>
            <p className="muted">
              Experienced in analyzing complex datasets, developing KPI reports,
              and supporting data-driven decision-making through business
              intelligence solutions.
            </p>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-head">
            <span>02 / SKILLS</span>
            <h2>Technical<br/><i>toolkit.</i></h2>
          </div>
          <div className="skill-grid">
            {skills.map(([name, desc, Icon]) => (
              <article className="skill-card" key={name}>
                <div className="icon"><Icon size={21}/></div>
                <h3>{name}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section experience">
          <div className="section-head">
            <span>03 / EXPERIENCE</span>
            <h2>Where I've<br/><i>worked.</i></h2>
          </div>
          <div className="timeline">
            {experience.map((item, i) => (
              <article className="job" key={item.role}>
                <div className="job-date">{item.date}</div>
                <div className="job-line"><span></span></div>
                <div className="job-body">
                  <p className="job-company">{item.company}</p>
                  <h3>{item.role}</h3>
                  <ul>{item.bullets.map((b, n) => <li key={n}>{b}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section projects">
          <div className="section-head">
            <span>04 / PROJECTS</span>
            <h2>Selected<br/><i>work.</i></h2>
          </div>
          <div className="project-grid">
            {projects.map(p => (
              <article className="project-card" key={p.number}>
                <div className="project-number">{p.number}</div>
                <div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <div className="project-arrow"><ArrowUpRight size={20}/></div>
              </article>
            ))}
          </div>
        </section>

        <section className="education section">
          <div>
            <span className="eyebrow">05 / EDUCATION</span>
            <h2>Bachelor of<br/><i>Engineering (IT).</i></h2>
          </div>
          <div className="edu-card">
            <strong>Savitribai Phule Pune University</strong>
            <span>2014 • 63.60%</span>
          </div>
        </section>

        <section id="contact" className="contact section">
          <p className="eyebrow">06 / CONTACT</p>
          <h2>Let's make<br/><i>data useful.</i></h2>
          <div className="contact-grid">
            <a href="mailto:gayatrigaikwad2011@gmail.com"><Mail/> gayatrigaikwad2011@gmail.com</a>
            <a href="tel:+917499711147"><Phone/> +91 7499711147</a>
            <a href="https://www.linkedin.com/in/gayatri-gaikwad-b40363b9" target="_blank"><Linkedin/> LinkedIn</a>
            <a href="https://github.com/Gayatri1147" target="_blank"><Github/> GitHub</a>
          </div>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} Gayatri Vitthal Gaikwad</span>
        <span>Data Analyst Portfolio</span>
      </footer>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
