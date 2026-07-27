import React from "react";
import { Vote, HeartPulse, Shield, Briefcase, TreePine, Facebook, Instagram } from "lucide-react";
import Logo from "@/components/Logo";

const DONATE = "https://secure.actblue.com/donate/georgio-proctor";
const amt = (n) => `${DONATE}?amount=${n}`;
const PORTRAIT = "https://www.georgioproctor.com/professional-politician-portrait.png";
const FLAG = "https://www.georgioproctor.com/american-flag-subtle-pattern.jpg";

const ISSUES = [
  { n: "01", title: "Voting Rights", body: "Protects voting rights and strengthens our democracy.", icon: Vote },
  { n: "02", title: "Health Care", body: "Fights for affordable health care and lower prescription drug costs for every family.", icon: HeartPulse },
  { n: "03", title: "Reproductive Freedom", body: "Defends reproductive freedom and the right to make personal health care decisions.", icon: Shield },
  { n: "04", title: "Working Families", body: "Stands up for working families with better jobs, fair wages, and affordable education.", icon: Briefcase },
  { n: "05", title: "Public Lands", body: "Protects America's public lands. Your donation will help defend our parks and forests for generations.", icon: TreePine },
];

export default function Home() {
  return (
    <div className="bg-white text-neutral-900 font-sans">
      {/* Nav */}
      <header className="sticky top-0 z-50 bg-white text-primary shadow-md border-b border-neutral-200">
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <a href="#top" aria-label="Proctor for Senate home">
            <Logo variant="color" />
          </a>
          <div className="flex items-center gap-6 text-sm font-medium">
            <a href="#about" className="hover:text-red-600 transition-colors">About</a>
            <a href="#issues" className="hover:text-red-600 transition-colors">Issues</a>
            <a href="#get-involved" className="hover:text-red-600 transition-colors">Get Involved</a>
            <a href={DONATE} target="_blank" rel="noopener noreferrer" className="bg-red-600 text-white px-4 py-2 rounded font-semibold hover:bg-red-700 transition">Donate</a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section id="top" className="relative bg-primary text-primary-foreground py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-cover bg-center" style={{ backgroundImage: `url('${FLAG}')` }} />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">Fighting for Our Future</h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 leading-relaxed max-w-3xl mx-auto">
              Join Georgio Proctor in building a stronger, more prosperous future for all Mississippians. Together, we can make a difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={DONATE} target="_blank" rel="noopener noreferrer" className="bg-red-600 text-white text-lg px-8 py-6 rounded font-semibold hover:bg-red-700 transition">Donate Now</a>
              <a href="#get-involved" className="bg-white text-primary text-lg px-8 py-6 rounded font-semibold hover:opacity-90 transition">Volunteer</a>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-12 md:py-16 pb-20 md:pb-32 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-primary">Meet Georgio Proctor</h2>
              <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
                <p>Georgio Proctor is a dedicated public servant. Born and raised in Greenwood, MS, Georgio understands the challenges we face every day.</p>
                <p>As a former educator and small business owner, Georgio has spent his career building bridges and finding solutions that work for everyone. His commitment to transparency, accountability, and results has earned him the trust of thousands across our state.</p>
                <p>Brother Proctor has pursued excellence in education, earning a Master's Degree in Nuclear Chemistry from Jackson State University, where he also taught Chemistry, and another Master's Degree in Medical Sciences from Ponce Health Sciences in St. Louis.</p>
                <p>Now, Georgio is ready to take that fight to the Senate, where he'll work tirelessly to create jobs, improve healthcare, and ensure every child has access to quality education.</p>
              </div>
            </div>
            <div className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl">
              <img alt="Georgio Proctor" src={PORTRAIT} className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Issues */}
      <section id="issues" className="py-12 md:py-16 pb-20 md:pb-32 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-primary">Where Georgio Stands</h2>
            <p className="text-xl text-muted-foreground">The values that guide this campaign</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {ISSUES.map((it) => (
              <div key={it.n} className="bg-muted/30 rounded-lg border border-neutral-200 p-6">
                <div className="text-primary mb-3"><it.icon className="w-9 h-9" strokeWidth={1.75} /></div>
                <h3 className="text-xl font-bold mb-2 text-primary">{it.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{it.body}</p>
              </div>
            ))}
            <div className="bg-primary text-primary-foreground rounded-lg p-6 flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-2 text-center">Stand With Georgio</h3>
              <p className="text-primary-foreground/85 mb-4 text-center">Your support powers this fight for our future.</p>
              <a href={DONATE} target="_blank" rel="noopener noreferrer" className="self-center bg-red-600 text-white text-lg font-semibold px-6 py-3 rounded hover:bg-red-700 transition">Donate Now</a>
            </div>
          </div>
        </div>
      </section>

      {/* Get Involved */}
      <section id="get-involved" className="pt-12 md:pt-16 pb-20 md:pb-32 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 text-primary">Get Involved</h2>
              <p className="text-xl text-muted-foreground">Join our movement and help us build a better future</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg border border-neutral-200 shadow-sm p-6">
                <h3 className="text-2xl font-bold mb-2 text-primary">Volunteer</h3>
                <p className="text-base text-muted-foreground mb-6">Make a difference in your community by joining our volunteer team</p>
                <ul className="space-y-3 mb-6 text-muted-foreground">
                  <li className="flex items-start"><span className="text-primary mr-2">&bull;</span><span>Knock on doors and talk to voters</span></li>
                  <li className="flex items-start"><span className="text-primary mr-2">&bull;</span><span>Make phone calls to supporters</span></li>
                  <li className="flex items-start"><span className="text-primary mr-2">&bull;</span><span>Help at campaign events</span></li>
                  <li className="flex items-start"><span className="text-primary mr-2">&bull;</span><span>Spread the word on social media</span></li>
                </ul>
                <a href="mailto:volunteer@proctorforsenate.com?subject=I'd%20like%20to%20volunteer" className="block text-center w-full bg-primary text-primary-foreground text-lg font-semibold px-6 py-4 rounded hover:opacity-90 transition">Sign Up to Volunteer</a>
              </div>
              <div id="donate" className="bg-white rounded-lg border border-neutral-200 shadow-sm p-6">
                <h3 className="text-2xl font-bold mb-2 text-primary">Donate</h3>
                <p className="text-base text-muted-foreground mb-6">Your contribution helps us reach more voters and win this race</p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <a href={amt(25)} target="_blank" rel="noopener noreferrer" className="block text-center text-lg font-semibold border border-primary text-primary px-6 py-4 rounded hover:bg-red-600 hover:text-white transition">$25</a>
                  <a href={amt(50)} target="_blank" rel="noopener noreferrer" className="block text-center text-lg font-semibold border border-primary text-primary px-6 py-4 rounded hover:bg-red-600 hover:text-white transition">$50</a>
                  <a href={amt(100)} target="_blank" rel="noopener noreferrer" className="block text-center text-lg font-semibold border border-primary text-primary px-6 py-4 rounded hover:bg-red-600 hover:text-white transition">$100</a>
                  <a href={amt(250)} target="_blank" rel="noopener noreferrer" className="block text-center text-lg font-semibold border border-primary text-primary px-6 py-4 rounded hover:bg-red-600 hover:text-white transition">$250</a>
                </div>
                <a href={DONATE} target="_blank" rel="noopener noreferrer" className="block text-center w-full bg-red-600 text-white text-lg font-semibold px-6 py-4 rounded hover:bg-red-700 transition">Donate Now</a>
                <p className="text-xs text-muted-foreground mt-4 text-center">Contributions are not tax deductible.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <Logo variant="white" className="mb-4" />
              <p className="text-primary-foreground/80 leading-relaxed">Paid for by Proctor for Senate.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#about" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">About</a></li>
                <li><a href="#issues" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Issues</a></li>
                <li><a href="#get-involved" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Get Involved</a></li>
                <li><a href={DONATE} target="_blank" rel="noopener noreferrer" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Donate</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Connect</h3>
              <div className="flex gap-4">
                <a href="https://www.facebook.com/proctorforsenate/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors"><Facebook className="w-5 h-5" /><span>Facebook</span></a>
                <a href="https://www.instagram.com/mister_amazing_/?hl=en" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors"><Instagram className="w-5 h-5" /><span>Instagram</span></a>
              </div>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
            <p>&copy; {new Date().getFullYear()} Proctor for Senate. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}