"use client"

import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main style={{ padding: "0 24px" }}>
      <div style={{ maxWidth: "1300px", margin: "20px auto" }}>
        <main className="min-h-screen bg-white px-4 sm:px-6 lg:px-8 py-6">
          <div className="max-w-[1600px] mx-auto">
            {/* Header */}


            {/* Hero */}
            <section className="mt-6 bg-[#f5f5f5] rounded-[28px] md:rounded-[40px] min-h-[calc(100vh-140px)] flex items-center justify-center px-6 sm:px-8 md:px-12">
              <div className="max-w-[900px] text-center">
                <p className="text-[13px] md:text-[14px] tracking-[0.22em] uppercase font-semibold text-[#2D7C8A] mb-6">
                  Amos Matthew
                </p>

                <h1 className="text-[42px] sm:text-[56px] md:text-[82px] lg:text-[110px] leading-[0.95] font-semibold tracking-[-0.04em] text-[#111827] mb-8">
                  Coming Soon
                </h1>

                <p className="text-[18px] md:text-[24px] leading-[1.7] text-[#4B5563] max-w-[760px] mx-auto mb-10">
                  A new case study is currently in progress. Thoughtful design,
                  strategy, and polished details are on the way.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="https://www.linkedin.com/in/swayamos"
                    className="inline-flex items-center justify-center h-[58px] px-10 rounded-[18px] border border-[#111827] text-[#111827] text-[18px] font-medium hover:bg-[#111827] hover:text-[#ffffff] transition-all duration-300"
                  >
                    View LinkedIn
                  </a>


                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </main>
  );
}