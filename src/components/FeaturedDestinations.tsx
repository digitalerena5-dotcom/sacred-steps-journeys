import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import { featuredDestinations } from "@/data/agencyData";

export function FeaturedDestinations() {
  return (
    <section className="bg-white py-16 sm:py-24 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#c5a059]">
            Inspirational Journeys
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">
            Popular Travel Destinations
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Discover curated travel experiences and pilgrimage routes with complete visa, flight, and hotel assistance from Pakistan.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredDestinations.map((dest) => (
            <div
              key={dest.id}
              className="group flex flex-col overflow-hidden rounded-sm border border-slate-200 bg-white shadow-xs hover:shadow-md transition-all duration-200"
            >
              {/* Destination Image */}
              <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                <img
                  src={dest.image}
                  alt={`${dest.name}, ${dest.country}`}
                  loading="lazy"
                  className="size-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-sm bg-[#0c2340]/85 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-xs">
                  <MapPin className="size-3 text-[#c5a059]" />
                  <span>{dest.country}</span>
                </div>
              </div>

              {/* Destination Content */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#0c2340]">
                    {dest.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-3">
                    {dest.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <Link
                    to={dest.link}
                    className="inline-flex items-center justify-between w-full rounded-sm border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-bold text-[#0c2340] group-hover:bg-[#0c2340] group-hover:text-white group-hover:border-[#0c2340] transition-colors"
                  >
                    <span>Explore</span>
                    <ArrowRight className="size-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
