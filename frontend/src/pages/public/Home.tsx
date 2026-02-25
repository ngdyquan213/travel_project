import {ButtonComponent} from "@syncfusion/ej2-react-buttons";
import Header from "../../components/public/Header";

const FeaturedDestination = ({ containerClass = '', bigCard = false, rating, title, activityCount, bgImage }: DestinationProps) => (
  <section className={`rounded-[14px] overflow-hidden bg-cover bg-center size-full min-w-70 ${containerClass} ${bgImage}`}>
    <div className="bg-linear200 h-full">
      <article className="featured-card">
        <div className="bg-white rounded-20 font-bold text-red-100 w-fit py-px px-3 text-sm">
          {rating}
        </div>

        <div className="flex flex-col gap-3.5">
          <h3 className={`${bigCard ? 'p-30-bold' : ''} text-lg font-semibold text-white`}>{title}</h3>

          <figure className="flex gap-2 items-center">
            <img
              src="/assets/images/david.webp"
              alt="user"
              className={`${bigCard ? 'size-11' : 'size-4'} rounded-full aspect-square `}
            />
            <p className={`${bigCard ? 'text-lg' : 'text-xs'} font-normal text-white`}>{activityCount} activities</p>
          </figure>
        </div>
      </article>
    </div>
  </section>
)

export default function Home() {
  return (
    <main className="flex flex-col">
      <section className="travel-hero">
        <div className="hero-wrap">
          <div className="wrapper hero-content">
            <article>
                <h1 className="p-72-bold text-dark-100">
                Plan Your Trip with Ease
                </h1>
                <p className="text-dark-100">
                Customize your travel itinerary in minutes—pick your destination, set your preferences, and explore with confidence.
                </p>
            </article>

            <div className="flex flex-col md:flex-row gap-4">
                <a href="/#trips">
                <ButtonComponent type="button" className="button-class h-11! w-full! md:w-60!">
                    <span className="p-16-semibold text-white">Get Started</span>
                </ButtonComponent>
                </a>

                <a href="/#destinations">
                <ButtonComponent type="button" className="button-class h-11! w-full! md:w-60!">
                    <span className="p-16-semibold text-white">Explore destinations</span>
                </ButtonComponent>
                </a>
            </div>
          </div>
        </div>
      </section>      
      <section className="pt-20 wrapper flex flex-col gap-10 h-full">
        <Header
          title="Featured Travel Destinations"
          description="Check out some of the best places you visit around the world"
          ctaText="View all destinations"
          ctaUrl="/destinations"
        />

        <div className="featured">
          <div className="featured-wrapper">
            <FeaturedDestination 
              bgImage="bg-card-1" 
              containerClass="h-1/3 lg:h-1/2" 
              bigCard
              title="Barcelona Tour" 
              rating={4.2} 
              activityCount={196} 
            />
            <div className="travel-featured">
              <FeaturedDestination 
                bgImage="bg-card-2" 
                bigCard 
                title="London" 
                rating={4.5} 
                activityCount={512} 
              />
              <FeaturedDestination 
                bgImage="bg-card-3" 
                bigCard 
                title="Australia Tour" 
                rating={3.5} 
                activityCount={250} 
              />
            </div>
          </div>

          <div className="flex flex-col gap-7.5">
            <FeaturedDestination 
              containerClass="w-full h-[240px]" 
              bgImage="bg-card-4" 
              title="Spain Tour" 
              rating={3.8} 
              activityCount={150} 
            />
            <FeaturedDestination 
              containerClass="w-full h-[240px]" 
              bgImage="bg-card-5" 
              title="Japan" 
              rating={5} 
              activityCount={150} 
            />
            <FeaturedDestination 
              containerClass="w-full h-[240px]" 
              bgImage="bg-card-6" 
              title="Italy Tour" 
              rating={4.2} 
              activityCount={500} 
            />
          </div>
        </div>
      </section>
      <section id="trips" className="py-20 wrapper flex flex-col gap-10">
          <Header 
            title="Handpicked Trips" 
            description="Browse well-planned trips designes for your travel style" 
            ctaText="View all trips"
            ctaUrl="/trips"
          />

          {/* <div className="trip-grid">
              {trips.map((trip) => (
                  <TripCard
                      key={trip.id}
                      id={trip.id}
                      name={trip.name}
                      imageUrl={trip.imageUrls[0]}
                      location={trip.itinerary?.[0]?.location ?? ""}
                      tags={[trip.interests, trip.travelStyle]}
                      price={trip.estimatedPrice}
                  />
              ))}
          </div>

          <PagerComponent
              totalRecordsCount={loaderData.total}
              pageSize={8}
              currentPage={currentPage}
              click={(args) => handlePageChange(args.currentPage)}
              cssClass="!mb-4"
          /> */}
      </section>
    </main>
  );
}
