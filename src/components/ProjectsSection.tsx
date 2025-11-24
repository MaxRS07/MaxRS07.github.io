import styles from './ProjectsSection.module.css';
import { DisplayProjects, Icon } from '@/types/ProjectData';

export default function ProjectsSection() {

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Projects</h2>
        <div className={styles.projectsGrid}>
          {DisplayProjects.map((project, index) => (
            <div key={index} className={styles.projectCard}>
              <h3 className={styles.projectTitle}>{project.name}</h3>
              <p className={styles.projectDescription}>{project.desc}</p>
              <div className={styles.projectFooter}>
                <a
                  href={project.github ? project.github.toString() : 'https://github.com/MaxRS07'}
                  className={styles.githubLink}
                  target='_blank'
                  rel={project.github ? 'noopener noreferrer' : undefined}
                  aria-label={project.github ? 'View on GitHub' : 'No GitHub link'}
                >
                  <img
                    src="https://cdn.simpleicons.org/github"
                    alt="GitHub"
                    className={styles.techTag}
                    width={20}
                    height={20}
                  />
                </a>

                <span className={styles.divider} aria-hidden="true" />

                <div className={styles.techTags}>
                  {project.tags.map((tag) => (
                    <ProjectIconTag key={tag.name} icon={tag} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectIconTag({ icon }: { icon: Icon }) {
  return (
    <img
      className={styles.techTag}
      src={icon.imgUrl.toString()}
      alt={icon.name}
      title={icon.name}
      loading="lazy"
      width={28}
      height={28}
    />
  );
}