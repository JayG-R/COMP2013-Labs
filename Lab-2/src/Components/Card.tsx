import { type ResortListing } from "../data/data";


export default function Card({
  pic,
  country,
  location,
  rating,
  price,
}: ResortListing) {
  return (
   <div className = "Card">
        <img src = {pic} alt = "image" width = "130px"/>
        <h2>{country}</h2>
        <p><i>{location}</i></p>
        <p style = {{ color: rating >= 4 ? 'green' : 'red' }}>
            {rating}★
        </p>
        <p>${price}/night</p>
    </div>
  );
}