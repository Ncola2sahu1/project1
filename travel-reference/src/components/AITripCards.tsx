import TripCard from "./TripCard";

interface AITripCardsProps {
  trips: any[];
  onBook: () => void;
}

export default function AITripCards({ trips, onBook }: AITripCardsProps) {
  if (!trips || trips.length === 0) return null;

  return (
    <div className="max-w-7xl mx-auto mt-12 grid md:grid-cols-3 gap-8">
      {trips.map((trip, index) => (
        <TripCard
          key={trip.id || trip.title || index}
          title={trip.title || trip.name || "AI Recommended Trip"}
          price={trip.price || trip.estimatedCost || 0}
          duration={trip.duration || `${trip.days || 3} Days`}
          transport={trip.transport || "Flight + Cab"}
          hotel={trip.hotel || "3★ Hotel"}
          rating={trip.rating || 4.8}
          image={trip.image || "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200"}
          onBook={onBook}
          onView={() => alert(`Details for ${trip.title || 'Trip'}`)}
        />
      ))}
    </div>
  );
}
