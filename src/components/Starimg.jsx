import starImg from "../images/icon-star.svg";
import styles from "./Starimg.module.css";
export default function Starimg() {
  return (
    <>
      <span className={styles.star}>
        <img src={starImg} alt="" />
      </span>
    </>
  );
}
