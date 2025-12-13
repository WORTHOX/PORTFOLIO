import React from 'react';
import ScrollToNext from '../../components/ScrollToNext';
import Footer from '../../components/Footer';

export default function InterestsInfo() {
    return (
        <div className="min-h-screen bg-black text-white px-4 md:px-8 py-20">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-6xl font-bold mb-8">Interests</h1>

                <div className="space-y-6 text-lg text-gray-300">
                    <p>
                        My interests span across technology, design, and culture.
                    </p>

                    <div className="pt-8">
                        <h2 className="text-2xl font-bold mb-4">What Drives Me</h2>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <li>• Creative Coding</li>
                            <li>• Interactive Design</li>
                            <li>• Digital Art</li>
                            <li>• Future Tech</li>
                        </ul>
                    </div>
                </div>
            </div>

            <Footer />
            <ScrollToNext nextPath="/contact" nextName="Contact Me" />
        </div>
    );
}
