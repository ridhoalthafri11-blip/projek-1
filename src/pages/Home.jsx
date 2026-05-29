import students from '../data/students'
import StudentCard from '../components/StudentCard/StudentCard'
import styles from './Home.module.css'

function Home() {
  return (
    <main className={styles.page}>
      <section className={styles.heroCard}>
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>Student Profile Showcase</p>
          <h1 className={styles.title}>Mini Project 1 — Student Profile Card App</h1>
          <p className={styles.subtitle}>
            A modern React beginner portfolio page that renders student data from an array of objects with reusable cards and responsive layout.
          </p>
        </div>

        <div className={styles.statsRow}>
          <div className={styles.statBox}>
            <strong className={styles.statValue}>{students.length}</strong>
            <span className={styles.statLabel}>Student Profiles</span>
          </div>
          <div className={styles.statBox}>
            <strong className={styles.statValue}>100%</strong>
            <span className={styles.statLabel}>Responsive</span>
          </div>
        </div>
      </section>

      <section className={styles.cardGrid}>
        {students.map((student) => (
          <StudentCard key={student.id} student={student} />
        ))}
      </section>
    </main>
  )
}

export default Home
