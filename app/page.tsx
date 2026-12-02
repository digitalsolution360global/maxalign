import Banner from "@/components/home/Banner";
import DrIntro from "@/components/home/Intro";
import Intro from "@/components/home/IntroSection";
import ServicesSection from "@/components/home/ServicesSection";
import CounterSection from "@/components/home/CounterSection";
import ServicesCenterSection from "@/components/home/ServicesCenterSection";
import Appointment from "@/components/home/Appointment";
import Testimonials from "@/components/home/Testimonials";
import ContactSection from "@/components/home/ContactSection";
import EmergencyDentalSection  from "@/components/home/EmergencyDentalSection";
import BlogSection from "@/components/home/BlogSection";





export default function HomePage() {
  return (
    <>
      <Banner />
      <DrIntro />
      <Intro />
      <ServicesSection />
      <CounterSection />
      <ServicesCenterSection />
      <Appointment />
      <Testimonials />
       <BlogSection />
        <ContactSection />
       <EmergencyDentalSection />
      {/* <ContactSection /> */}
      {/* Other sections of homepage */}
    </>
  );
}
