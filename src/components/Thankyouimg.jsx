import thankyouimg from "../images/illustration-thank-you.svg";
import thankyouimgstyles from "./Thankyouimg.module.css";
export default function Thankyouimg() {
  return (
    <span className={thankyouimgstyles.illustration}>
      <img src={thankyouimg} alt="thankyouimg" />
    </span>
  );
}
