"use client";

import Image from "next/image";
import Lottie from "lottie-react";
import Loading from "../../public/Metaverse_Technology.json"
import Navbar from "@/components/Navbar";
import SocialSidebar from "@/components/SocialSidebar";

export default function Home() {
  return (
    <>
      <header>
        <Navbar />
      </header>
      <main className="flex min-h-screen flex-col items-center justify-start relative">
        <section className="fixed top-50 left-0">
          <SocialSidebar />
        </section>
      </main>
    </>
  );
}
