import styles from './ProjectsStyles.module.css';
import jobportal from '../../assets/jobportal.png';
import Youtube from '../../assets/Youtube.png';
// import fitLift from '../../assets/fitlift.png';
import ProjectCard from '../../common/ProjectCard';
import crypto from '../../assets/crypto.png'

function Projects() {
  return (
    <section id="projects" className={styles.container}>
      <h1 className="sectionTitle">Projects</h1>
      <div className={styles.projectsContainer}>
        <ProjectCard
          src={jobportal}
          link="http://job-portal-client-kappa-mocha.vercel.app"
          h3="Job Portal"
          p="Job-portal App"
        />
        <ProjectCard
          src={Youtube}
          link="https://poetic-custard-389474.netlify.app/"
          h3="YouTube"
          p="Youtube App"
        />
        <ProjectCard
          src={crypto}
          link="http://crytrack.netlify.app"
          h3="Crypto-Tracker"
          p="Traking App"
        />

        {/* <ProjectCard
          src={fitLift}
          link="https://github.com/Ade-mir/company-landing-page-2"
          h3="FitLift"
          p="Fitness App"
        /> */}
      </div>
      <button className={styles.btn}>
        <a target='_blank' href="https://github.com/MohdShoeb8376">See More</a>
      </button>
    </section>
  );
}

export default Projects;
