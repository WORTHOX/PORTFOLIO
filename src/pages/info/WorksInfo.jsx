import React from 'react';
import ScrollToNext from '../../components/ScrollToNext';
import Footer from '../../components/Footer';

export default function WorksInfo() {
    return (
        <div className="min-h-screen bg-black text-white px-4 md:px-8 py-20">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-6xl font-bold mb-8">Featured Works</h1>

                <div className="space-y-8">
                    <div className="border border-gray-800 p-6 rounded-lg">
                        <h3 className="text-2xl font-bold mb-2">Creative Work #1</h3>
                        <p className="text-gray-400 mb-4">Digital Art & Design</p>
                        <p className="text-gray-300">
                            Detailed description of the creative work and its impact.
                        </p>
                    </div>

                    <div className="border border-gray-800 p-6 rounded-lg">
                        <h3 className="text-2xl font-bold mb-2">Creative Work #2</h3>
                        <p className="text-gray-400 mb-4">Motion Graphics</p>
                        <p className="text-gray-300">
                            Detailed description of the creative work and its impact.
                        </p>
                    </div>
                </div>
            </div>

            <Footer />
            <ScrollToNext nextPath="/projects" nextName="Projects" />
        </div>
    );
}
