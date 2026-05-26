
import styles from './css/userProfile.module.css';

function UserProfile() {
  return (
    <div className={styles.userCard}>
      <h1 className={styles.heading}>User Profile</h1>
      <div>
            <img className={styles.img} src="https://images.pexels.com/photos/459225/pexels-photo-459225.jpeg?cs=srgb&dl=daylight-environment-forest-459225.jpg&fm=jpg" alt="Image" />
      </div>
      <div className={styles.text}>
        <h4>Sheliya Hemanshi</h4>
        <p>Software developer </p>
      </div>
    </div>
  )
}

export default UserProfile
