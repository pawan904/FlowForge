import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProductValue from '../components/ProductValue';
import ProductShowcase from '../components/ProductShowcase';
import HowItWorks from '../components/HowItWorks';
import InteractiveDemo from '../components/InteractiveDemo';
import UseCases from '../components/UseCases';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';

export default function Landing() {
    return (
        <>
            <Navbar />
            <main id="main-content">
                <Hero />
                <ProductValue />
                <ProductShowcase />
                <HowItWorks />
                <InteractiveDemo />
                <UseCases />
                <FinalCTA />
            </main>
            <Footer />
        </>
    );
}
