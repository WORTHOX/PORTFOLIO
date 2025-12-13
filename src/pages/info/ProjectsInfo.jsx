import React from 'react';
import ScrollToNext from '../../components/ScrollToNext';
import Footer from '../../components/Footer';

export default function ProjectsInfo() {
    return (
        <div className="min-h-screen bg-black text-white px-4 md:px-8 py-20">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-6xl font-bold mb-8">My Projects</h1>

                <div className="space-y-8">
                    <div className="border border-gray-800 p-6 rounded-lg">
                        <h3 className="text-2xl font-bold mb-2">Project One</h3>
                        <p className="text-gray-400 mb-4">A revolutionary web application</p>
                        <p className="text-gray-300">
                            Description of the project, technologies used, and impact created.
                        </p>
                    </div>

                    <div className="border border-gray-800 p-6 rounded-lg">
                        <h3 className="text-2xl font-bold mb-2">Project Two</h3>
                        <p className="text-gray-400 mb-4">Innovative 3D experience</p>
                        <p className="text-gray-300">
                            Description of the project, technologies used, and impact created.
                        </p>
                    </div>
                </div>
            </div>

            <Footer />
            <ScrollToNext nextPath="/interests" nextName="Interests" />
        </div>
    );
}
