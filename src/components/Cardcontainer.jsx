import Starimg from "./Starimg";
import styles from "./Cardcontainer.module.css";
import Ratingnumbers from "./Ratingnumbers";
import { useState } from "react";
import Thankyoucontainer from "./Thankyoucontainer";
export default function Cardcontainer() {
  const [selectedRating, setSelectedRating] = useState(null);
  const [submit, setSubmit] = useState(false);
  const [error, setError] = useState(false);
  function handleRatingClick(number) {
    setSelectedRating(number);
    setError(false);
  }
  function handleSubmit() {
    if (selectedRating === null) {
      setError(true);
      return;
    }
    setSubmit(true);
  }
  function handleGoBackReset() {
    setSelectedRating(null)
    setError(false)
    setSubmit(false)
  }
  return submit ? (
    <Thankyoucontainer selectedRating={selectedRating} onGoBack={handleGoBackReset} />
  ) : (
    <div className={styles.container}>
      <Starimg />
      <p className={styles.header}>How did we do ?</p>
      <p className={styles.paracontent}>
        Please let us know how we did with your support request.All feedback is
        appreciated to help us improve our offering!
      </p>

      <div className={styles.ratinglist}>
        {[1, 2, 3, 4, 5].map((number) => (
          <Ratingnumbers
            key={number}
            onSelect={handleRatingClick}
            isSelected={number === selectedRating}
            number={number}
          />
        ))}
      </div>
      {error && (
        <p className={styles.error}>
          Please select a rating before submitting.
        </p>
      )}
      <button className={styles.submitbtn} onClick={handleSubmit}>
        submit
      </button>
    </div>
  );
}
