import TripCard from "./TripCard";

interface Props {
    trips: any[];
    onBook: () => void;
}

export default function AITripCards({ trips, onBook }: Props) {

    if (!trips.length) return null;

    return (

        <div className="max-w-7xl mx-auto mt-12 grid lg:grid-cols-3 md:grid-cols-2 gap-8">

            {trips.map((trip) => (

                <TripCard
                    key={trip.id}
                    title={trip.title}
                    price={trip.totalCost}
                    duration={trip.duration}
                    transport={trip.transport}
                    hotel={trip.hotel}
                    rating={trip.rating}
                    image={trip.image}

                    weather={trip.weather}
                    distance={trip.distance}

                    travelTime={trip.travelTime}

                    weatherIcon={trip.weatherIcon}

                    onBook={onBook}
                    onView={() => console.log(trip)}
                />

            ))}

        </div>

    );

}