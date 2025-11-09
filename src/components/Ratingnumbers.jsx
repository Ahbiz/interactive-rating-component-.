import numstyles from "./Ratingnumbers.module.css";
export default function Ratingnumbers({ number, onSelect, isSelected }) {
  function changeColor() {
    onSelect(number)
  }
  const buttonClasses = `${numstyles.ratingnumber} ${
    isSelected ? numstyles.selected : ''
  }`;
  return <button className={buttonClasses} onClick={changeColor}>{number}</button>;
}
