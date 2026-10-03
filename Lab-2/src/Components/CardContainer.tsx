import Card from "./Card";
import type {ResortListing} from "../data/data";

interface CardContainerProps{
    listings: ResortListing[];
}

export default function CardContainer({listings}: CardContainerProps){
    return (
    <div className = "CardContainer">
       {listings.map((list) => (
        <Card key={list.id} {...list} />
       ))}
       <Card
            id = {7}
            pic = "src\assets\images\DMhotel.jpg"
            country = "Kalambaka"
            location = "Divani Meteora Hotel"
            rating = {4.2}
            price = {302}
        />
    </div>
    );
}