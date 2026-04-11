"use client";

import React,{useState}from 'react'
import Image from "next/image"
import Link from "next/link"
import { Building, Crown, Plus, Sparkles, Ticket } from "lucide-react";

import {SignInButton} from "@clerk/nextjs"
import {UserButton,useAuth} from "@clerk/nextjs"
import {Unauthenticated,Authenticated} from "convex/react"
import {BarLoader} from "react-spinners"
import {useStoreUser} from "@/hooks/use-store-user"
import {useOnboarding} from "@/hooks/use-onboarding"
import OnboardingModal from "./onboarding-modal";
import  SearchLocationBar from "./search-location-bar"
import { Badge } from "./ui/badge";
import UpgradeModal from "./upgrade-modal";


import { Button } from '@/components/ui/button';

const Header = () => {

  const {isLoading}=useStoreUser();
  const [showUpgradeModal,setShowUpgradeModal] =useState(false);
  const {showOnboarding,handleOnboardingComplete,handleOnboardingSkip} = useOnboarding();

  const { has } = useAuth();
  
  const hasPro = has?.({plan:"pro"});
 
  return (
    <>
    <nav className = {"fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-xl z-20 border-b"}>
      <div className = {"max-w-7xl mx-auto px-6 py-4 flex items-center justify-between  "}>
      {/* logo */}
      <Link href = {"/"} className = {"flex items-center "}>
      <Image 
          src = "/image1.png" 
          alt = "spott logo" 
          height = {500} 
          width = {500} 
          className ={"h-11 w-full"}>
      </Image>
      </Link>

      {hasPro && (
        <Badge className = {"bg-linear-to-r from-pink-500 to to-orange-500 gap-1 text-white ml-3"}>
          <Crown className = {"w-3 h-3"}/>
            Pro   
        </Badge>
      )}

      <div className = "hidden md:flex flex-1 justify-center">
              <SearchLocationBar/>
      </div>
      

      <div className={"flex items-center"}>
        {!hasPro && 
        <Button className = "cursor-pointer" variant = {"ghost"} size ="sm" onClick ={() => setShowUpgradeModal(true)}>
          Pricing
        </Button>}

        <Button variant = {"ghost"} size ="sm" asChild className={"mr-2"}>
          <Link href="/explore">Explore</Link>
        </Button>
        
          <Authenticated>
              <Button size="sm" asChild className="flex gap-2 mr-4">
                <Link href = "/create-event">
                  <Plus className="w-4 h-4"/>
                  <span className = "hidden sm:inline">Create Event</span>
                </Link>
              </Button>

              <UserButton>
                <UserButton.MenuItems>
                  <UserButton.Link 
                    label = "My tickets"
                    labelIcon = { <Ticket size = {16}/> }
                    href = "/my-tickets"
                  />
                  
                  <UserButton.Link
                    label = "My Events"
                    labelIcon = { <Ticket size = {16}/> }
                    href = "/my-events"    
                  />
                  
                </UserButton.MenuItems>
              </UserButton>
          </Authenticated>

          <Unauthenticated>
              <SignInButton mode = "modal"> 
                <Button className="cursor-pointer">Sign in</Button>
              </SignInButton>
          </Unauthenticated> 
      </div>
      

      {/* search bar nd location for dekstop */}
      

      {/* right action */}
      
      </div>

      <div className = "md:hidden border-t py-3 px-3">
        <SearchLocationBar/>
      </div>

      {/* search nd location bar for mobile  */}
      { isLoading && (
        <div className = "absolute bottom-0 left-0 w-full">
          <BarLoader width={"100%"} color = "gray"></BarLoader>
        </div>)}
    </nav>
    {/* models */}
    <OnboardingModal 
      isOpen = {showOnboarding}
      onClose = {handleOnboardingSkip}
      onComplete = {handleOnboardingComplete}
    />

    <UpgradeModal
      isOpen = {showUpgradeModal}
      onClose = {() => setShowUpgradeModal(false)}
      trigger = "header"
    />
    
    </>
  );
}

export default Header