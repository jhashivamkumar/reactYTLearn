import React from 'react';
function Card(props) {
  return (
    <div className="card">
      <img src={props.imgSrc} alt="profile pic" />
      <h2>{props.title}</h2>
      <p>{props.description}</p>
        <button>{props.buttonText}</button>
    </div>
  )
}
export default Card;