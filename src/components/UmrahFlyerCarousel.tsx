import { useState, useEffect, useCallback, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { companyInfo } from "@/data/agencyData";

export interface UmrahFlyer {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  airline: string;
  dates: string;
}

const umrahFlyers: UmrahFlyer[] = [
  {
    id: "salamair-21d-03jan",
    src: "/umrah-packages/package-01-salamair-21d-03jan.jpg",
    title: "21 Days Revised Umrah Package",
    subtitle: "Makkah & Madinah • Ziyarat Included",
    airline: "SalamAir",
    dates: "03 Jan – 24 Jan",
  },
  {
    id: "saudia-21d-08jan",
    src: "/umrah-packages/package-02-saudia-21d-08jan.jpg",
    title: "21 Days Umrah Packages",
    subtitle: "12N Makkah | 8N Madinah",
    airline: "Saudia",
    dates: "08 Jan / 12 Jan / 15 Jan",
  },
  {
    id: "saudia-15d-04jan",
    src: "/umrah-packages/package-03-saudia-15d-04jan.jpg",
    title: "15 Days Umrah Packages",
    subtitle: "8N Makkah | 6N Madinah",
    airline: "Saudia",
    dates: "04 Jan – 18 Jan",
  },
  {
    id: "saudia-21d-18jan",
    src: "/umrah-packages/package-04-saudia-21d-18jan.jpg",
    title: "21 Days Umrah Packages",
    subtitle: "12N Makkah | 8N Madinah",
    airline: "Saudia",
    dates: "18 Jan – 07 Feb",
  },
  {
    id: "shaban-ramadan-21d-20jan",
    src: "/umrah-packages/package-05-shaban-ramadan-21d-20jan.jpg",
    title: "Shaban & Ramadan 21 Days Umrah",
    subtitle: "12N Makkah | 8N Madinah",
    airline: "Saudia",
    dates: "20 Jan – 09 Feb",
  },
  {
    id: "shaban-ramadan-21d-22jan",
    src: "/umrah-packages/package-06-shaban-ramadan-21d-22jan.jpg",
    title: "Shaban & Ramadan 21 Days Umrah",
    subtitle: "12N Makkah | 8N Madinah",
    airline: "Saudia",
    dates: "22 Jan – 11 Feb",
  },
  {
    id: "saudia-15d-23jan",
    src: "/umrah-packages/package-07-saudia-15d-23jan.jpg",
    title: "15 Days Umrah Packages",
    subtitle: "8N Makkah | 6N Madinah",
    airline: "Saudia",
    dates: "23 Jan – 06 Feb",
  },
  {
    id: "shaban-ramadan-21d-26jan",
    src: "/umrah-packages/package-08-shaban-ramadan-21d-26jan.jpg",
    title: "Shaban & Ramadan 21 Days Umrah",
    subtitle: "12N Makkah | 8N Madinah",
    airline: "Saudia",
    dates: "26 Jan – 15 Feb",
  },
  {
    id: "shaban-ramadan-21d-27jan",
    src: "/umrah-packages/package-09-shaban-ramadan-21d-27jan.jpg",
    title: "Shaban & Ramadan 21 Days Umrah",
    subtitle: "12N Makkah | 8N Madinah",
    airline: "Saudia",
    dates: "27 Jan – 16 Feb",
  },
  {
    id: "ramadan-21d-03feb",
    src: "/umrah-packages/package-10-ramadan-21d-03feb.jpg",
    title: "Ramadan Mubarak 21 Days Umrah",
    subtitle: "12N Makkah | 8N Madinah",
    airline: "Saudia",
    dates: "03 Feb – 23 Feb",
  },
  {
    id: "ramadan-21d-04feb",
    src: "/umrah-packages/package-11-ramadan-21d-04feb.jpg",
    title: "Ramadan Mubarak 21 Days Umrah",
    subtitle: "12N Makkah | 8N Madinah",
    airline: "Saudia",
    dates: "04 Feb – 24 Feb",
  },
  {
    id: "ramadan-21d-05feb",
    src: "/umrah-packages/package-12-ramadan-21d-05feb.jpg",
    title: "Ramadan Mubarak 21 Days Umrah",
    subtitle: "12N Makkah | 8N Madinah",
    airline: "Saudia",
    dates: "05 Feb – 25 Feb",
  },
  {
    id: "ramadan-16d-07feb",
    src: "/umrah-packages/package-13-ramadan-16d-07feb.jpg",
    title: "Ramadan Mubarak 16 Days Umrah",
    subtitle: "9N Makkah | 6N Madinah",
    airline: "Saudia",
    dates: "07 Feb – 22 Feb",
  },
  {
    id: "eid-special-21d-26feb",
    src: "/umrah-packages/package-14-eid-special-21d-26feb.jpg",
    title: "Eid Special 21 Days Umrah Package",
    subtitle: "12N Makkah | 8N Madinah",
    airline: "Saudia",
    dates: "26 Feb – 18 Mar",
  },
];

export function UmrahFlyerCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [pausedFlyerId, setPausedFlyerId] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!emblaApi || isPaused) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = setInterval(() => {
      emblaApi.scrollNext();
    }, 3500);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [emblaApi, isPaused]);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
    },
    [emblaApi]
  );

  const handleImageClick = (flyerId: string) => {
    if (isPaused && pausedFlyerId === flyerId) {
      // Clicking the same paused image resumes the carousel
      setIsPaused(false);
      setPausedFlyerId(null);
    } else {
      // Clicking any image stops the carousel
      setIsPaused(true);
      setPausedFlyerId(flyerId);
    }
  };

  const togglePlayPause = () => {
    setIsPaused((prev) => {
      const next = !prev;
      if (!next) {
        setPausedFlyerId(null);
      }
      return next;
    });
  };

  const whatsappBase = companyInfo.whatsapp.replace(/[^0-9]/g, "");

  return (
    <section
      id="umrah-flyers"
      className="relative bg-gradient-to-b from-slate-50 via-white to-sky-50/30 py-12 sm:py-16 font-sans border-b border-slate-200 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-900">
              <Sparkles className="size-3.5 text-amber-600" />
              <span>Umrah Package Flyers</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0c2340] sm:text-3xl lg:text-4xl">
              Upcoming Umrah Departure Packages
            </h2>
            <p className="mt-1 text-sm text-slate-600 sm:text-base">
              Click any package image to pause the carousel and view full hotel &amp; flight details.
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="mr-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold tabular-nums text-[#0c2340] shadow-xs">
              {String(selectedIndex + 1).padStart(2, "0")} /{" "}
              {String(umrahFlyers.length).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={togglePlayPause}
              aria-label={isPaused ? "Resume carousel" : "Pause carousel"}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold shadow-xs transition-all active:scale-95 ${
                isPaused
                  ? "border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100"
                  : "border-slate-300 bg-white text-[#0c2340] hover:border-[#0c2340] hover:bg-slate-50"
              }`}
            >
              {isPaused ? (
                <>
                  <Play className="size-3.5 fill-current" />
                  <span>Paused • Resume</span>
                </>
              ) : (
                <>
                  <Pause className="size-3.5" />
                  <span>Pause</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Previous package flyer"
              className="flex size-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-xs hover:bg-slate-50 hover:border-[#0c2340] hover:text-[#0c2340] transition-colors active:scale-95"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Next package flyer"
              className="flex size-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-xs hover:bg-slate-50 hover:border-[#0c2340] hover:text-[#0c2340] transition-colors active:scale-95"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>

        {/* Embla Carousel Viewport */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="-ml-4 flex">
            {umrahFlyers.map((flyer) => {
              const isSelected = isPaused && pausedFlyerId === flyer.id;
              const whatsappUrl = `https://wa.me/${whatsappBase}?text=${encodeURIComponent(
                `Assalam-o-Alaikum Navafly Travels, I am interested in the ${flyer.title} (${flyer.airline}, ${flyer.dates}). Please share booking details.`
              )}`;

              return (
                <div
                  key={flyer.id}
                  className="min-w-0 shrink-0 grow-0 basis-full pl-4 sm:basis-1/2 lg:basis-1/3"
                >
                  <div
                    className={`flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-300 ${
                      isSelected
                        ? "border-amber-400 ring-2 ring-amber-300 shadow-lg"
                        : "border-slate-200 hover:border-blue-300 hover:shadow-md"
                    }`}
                  >
                    {/* Clickable Flyer Image */}
                    <button
                      type="button"
                      onClick={() => handleImageClick(flyer.id)}
                      aria-label={
                        isSelected
                          ? `${flyer.title} - carousel paused. Click to resume.`
                          : `${flyer.title} - click to stop carousel.`
                      }
                      className="group relative block w-full cursor-pointer bg-slate-100 focus:outline-none"
                    >
                      <img
                        src={flyer.src}
                        alt={`${flyer.title} - ${flyer.airline} (${flyer.dates})`}
                        loading="lazy"
                        className="aspect-[3/4] w-full object-contain bg-white transition-transform duration-300 group-hover:scale-[1.01]"
                      />

                      {/* Pause Status Badge */}
                      <span
                        className={`absolute top-3 right-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-sm backdrop-blur-xs transition-opacity duration-200 ${
                          isSelected
                            ? "bg-amber-500 text-white opacity-100"
                            : "bg-[#0c2340]/80 text-white opacity-0 group-hover:opacity-100"
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Pause className="size-3 fill-current" />
                            <span>Paused</span>
                          </>
                        ) : (
                          <>
                            <Pause className="size-3" />
                            <span>Click to pause</span>
                          </>
                        )}
                      </span>
                    </button>

                    {/* Footer Meta & WhatsApp Action */}
                    <div className="flex flex-1 flex-col justify-between gap-3 border-t border-slate-100 p-4">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-blue-700">
                          <span>{flyer.airline}</span>
                          <span className="text-slate-500">{flyer.dates}</span>
                        </div>
                        <h3 className="mt-1 text-sm font-bold text-[#0c2340] line-clamp-1">
                          {flyer.title}
                        </h3>
                        <p className="text-xs text-slate-500">{flyer.subtitle}</p>
                      </div>

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800 transition-colors hover:bg-emerald-100"
                      >
                        <MessageCircle className="size-3.5 text-emerald-600" />
                        <span>Inquire on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-1.5">
          {umrahFlyers.map((flyer, idx) => (
            <button
              key={flyer.id}
              type="button"
              onClick={() => scrollTo(idx)}
              aria-label={`Go to slide ${idx + 1}: ${flyer.title}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                selectedIndex === idx
                  ? "w-7 bg-[#0c2340]"
                  : "w-2.5 bg-slate-300 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
