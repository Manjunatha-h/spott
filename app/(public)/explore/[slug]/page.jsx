"use client"

import React from 'react'
import {useParams,useRouter,notFound} from "next/navigation";
import { CATEGORIES } from "@/lib/data";
import {useConvexQuery} from "@/hooks/use-convex-query";
import {api} from "@/convex/_generated/api";
import {Loader2} from "lucide-react";
import {parseLocationSlug} from "@/lib/location-utils";
import EventCard from "@/components/event-card";
import { Slot } from '@radix-ui/react-slot';

// 👉 [slug] → one value
// 👉 [...slug] → multiple values
// 👉 [[...slug]] → optional + multiple


const DynamicExplorePage = () => {

  const params = useParams();
  const router = useRouter();
  const {slug} = params; // slug = params.slug
  console.log(slug);

  //if category click slug
  const categoryinfo = CATEGORIES.find(
    (cat)=> cat.id === slug
  );


  const isCategory = !!categoryinfo;
  console.log(isCategory);

  

  //if its not category then it should be valid location one
  const {city,state,isValid} = !isCategory ? parseLocationSlug(slug) : {city:null,state:null,isValid:false};

  console.log(city,state,isValid);

  if(!isCategory && !isValid){
    notFound();
  }

  const {data:events,isLoading:isLoading} =
    useConvexQuery(
      isCategory 
        ? api.explore.getEventsByCategory
        : api.explore.getEventsByLocation,
      isCategory 
        ? { category:slug, limit:50 }
        : city && state 
          ? { city,state,limit:50}
          : "skip"
  );

  const handleEventClick = (eventSlug) => {
      router.push(`/events/${eventSlug}`);
  };

  
  if(isLoading){
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-purple-500"/>
            </div>
        );
  }

  if(isCategory){
    return (
    <>
      <div className="pb-5">
        <div className="flex items-center gap-4 mb-4">
          <div className="text-6xl">{ categoryinfo.icon }</div>
          <div>
            <h1 className="text-5xl md:text-6xl font-bold">
            { categoryinfo.label }
          </h1>
            <p className="text-lg text-muted-foreground mt-2">
              { categoryinfo.description }
            </p>
          </div>
         </div>
          {events && events.length > 0 && (
            <p>
              {events.length} event{events.length !== 1 ? "s" : ""} found
            </p>
          )}

        </div>

        {events && events.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
              {events.map((event)=>(
                <EventCard
                    key={event._id}
                    event={event}
                    onClick={()=> handleEventClick(event.slug)}
                  />
               ))}
             </div>
         ) : (
          <p>
            No events found in this category.
          </p>
         )}
    </>
    );
  }

  return (
    <>
      <div className="pb-5">
        <div className="flex items-center gap-4 mb-4">
          <div className="text-6xl">📍</div>
          <div>
            <h1 className="text-5xl md:text-6xl font-bold">
            Events in {city}
          </h1>
            <p className="text-lg text-muted-foreground mt-2">
              {state},India
            </p>
          </div>
         </div>
          {events && events.length > 0 && (
            <p>
              {events.length} event{events.length !== 1 ? "s" : ""} found
            </p>
          )}

        </div>

        {events && events.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
              {events.map((event)=>(
                <EventCard
                    key={event._id}
                    event={event}
                    onClick={()=> handleEventClick(event.slug)}
                  />
               ))}
             </div>
         ) : (
          <p>
            No events found in this Location.
          </p>
         )}
    </>
  )
}

export default DynamicExplorePage