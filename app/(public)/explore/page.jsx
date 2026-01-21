"use client";

import React,{useRef} from 'react';
import {api} from "@/convex/_generated/api";
import {useConvexQuery} from "@/hooks/use-convex-query";
import {Carousel} from "@/components/ui/Carousel";
import {CarouselContent} from "@/components/ui/CarouselContent";
import {CarouselItem} from "@/components/ui/CarouselItem";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image"


const ExplorePage = () => {

    const {data:currentUser} = useConvexQuery(api.users.getCurrentuser);
    const plugin = useRef(Autoplay({delay:5000,stopOnInteraction:true}));
    const router = useRouter();

    const { data:featuredEvents,isLoading:loadingFeatured } = 
    useConvexQuery(
        api.explore.getFeaturedEvents,
        {limit:3}
    );

    const {data:localEvents,isLoading:loadingLocal}=
    useConvexQuery(
        api.explore.getEventsByLocation,
        {
            city:currentUser?.location?.city || "gurugram",
            state:currentUser?.location?.state || "Haryana",
            limit :4,
        }
    );

    const { data:popularEvents,isLoading:loadingPopular } =
    useConvexQuery(
        api.explore.getPopularEvents,
        { limit:6 }
    );

    const {data:categoryCounts}=useConvexQuery(
        api.explore.getCategoryCounts
    );

    const handleEventClick = (slug) => {
        router.push(`/events/${slug}`);
    }

    return (
        <>
            <div className="pb-12 text-center">
                <h1 className = "text-5xl md:text-6xl font-bold mb-4">Discover Events</h1>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                    Explore featured events, find what&apos;s happening locally, or browse 
                    events across India
                </p>
            </div>

            {/* featured carousel */}

            {featuredEvents && featuredEvents.length > 0 && 
                <div className="mb-16">
                    <Carousel 
                        className="w-full " 
                        plugin={[plugin.current]}
                        onMouseEnter={plugin.current.stop}
                        onMouseLeave={plugin.current.reset}
                    >
                        <CarouselContent>
                            {featuredEvents.map((event) => (
                            <CarouselItem key={event.id}>
                                <div 
                                    onClick={handleEventClick}
                                    className="relative h-[400px] rounded-xl overflow-hidden cursor-pointer"
                                >
                                    {event.coverImage ? (
                                    <Image
                                        src={event.coverImage} 
                                        alt = {event.title} 
                                        fill
                                        className="object-cover"
                                        priority
                                    />
                                    ) : (
                                    <div
                                        className="absolute inset-0"
                                        style={{ backgroundColor : event.themeColor }}
                                    ></div>)}
                                </div>
                            </CarouselItem>
                            ))}
                        </CarouselContent>
                        <CarouselPrevious />
                        <CarouselNext />
                    </Carousel>
                </div>
            }
            {/* local Events  */}

            {/* Browse by Category  */}

            {/* popular events  */}

            {/* emty state  */}
        </>
    );
}

export default ExplorePage