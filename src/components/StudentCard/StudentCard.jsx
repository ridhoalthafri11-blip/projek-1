import styles from './StudentCard.module.css'

function StudentCard({ student }) {
  return (
    <article className={styles.card}>
      <div className={styles.avatarWrap}>
        <img className={styles.avatar} src={student.image} alt={student.name} />
      </div>

      <div className={styles.content}>
        <p className={styles.badge}>{student.className}</p>
        <h2 className={styles.name}>{student.name}</h2>

        <div className={styles.metaList}>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Hobby</span>
            <span className={styles.metaValue}>{student.hobby}</span>
          </div>

          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Cita-cita</span>
            <span className={styles.metaValue}>{student.dream}</span>
          </div>
        </div>

        <blockquote className={styles.quote}>{student.quote}</blockquote>
      </div>
    </article>
  )
}

export default StudentCard
