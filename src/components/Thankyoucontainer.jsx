import thankyoustyles from "./Thankyoucontainer.module.css";
import Thankyouimg from "./Thankyouimg";
export default function Thankyoucontainer({ selectedRating, onGoBack }) {
  return (
    <div className={thankyoustyles.thankyoucontainer}>
      <div className={thankyoustyles.illustration}>
        <Thankyouimg />
      </div>
      <div className={thankyoustyles.selectedrate}>
        You selected {selectedRating} out of 5
      </div>
      <h2 className={thankyoustyles.thankyoutitle}>Thank you!</h2>
      <p className={thankyoustyles.thankyoutext}>
        We appreciate you taking the time to give a rating. If you ever need
        more support, don't hesitate to get in touch!
      </p>
      <button className={thankyoustyles.rateagainbtn} onClick={onGoBack}>
        Rate again
      </button>
    </div>
  );
}
