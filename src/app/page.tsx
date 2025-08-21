import Container from "@/components/Container";
import { Hero } from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function Home() {
  return (
    <div className="layout">
      <Container>
        <div className="left-line"/>
        <div className="right-line"/>
        <Navbar />
        <Hero />
      </Container>
    </div>
  );
}
