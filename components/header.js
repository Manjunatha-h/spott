"use client";
import React,{useState}from 'react'
import Image from "next/image"
import Link from "next/link"
import { Building, Crown, Plus, Sparkles, Ticket } from "lucide-react";

import {SignInButton} from "@clerk/nextjs"
import {UserButton} from "@clerk/nextjs"
import {Unauthenticated,Authenticated} from "convex/react"
import {BarLoader} from "react-spinners"
import {useStoreUser} from "@/hooks/use-store-user"

import { Button } from '@/components/ui/button';

const Header = () => {

  const {isLoading}=useStoreUser();
  const [showUpgradeModal,setShowUpgradeModal] =useState();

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

      <div className={"flex items-center"}>
        <Button className = "cursor-pointer" variant = {"ghost"} size ="sm" onClick ={setShowUpgradeModal}>
          Pricing
        </Button>

        <Button variant = {"ghost"} size ="sm" asChild className={"mr-2"}>
          <Link href="explore">Explore</Link>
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
      {/* search nd location bar for mobile  */}

      { isLoading && (
        <div className = "absolute bottom-0 left-0 w-full">
          <BarLoader width={"100%"} color = "gray"></BarLoader>
        </div>)}
    </nav>
    {/* models */}
    </>
  );
}

export default Header