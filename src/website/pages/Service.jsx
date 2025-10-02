import React from 'react'
import { FaHeartbeat, FaUserMd, FaAmbulance, FaSyringe, FaBone, FaBrain, FaBaby, FaHospital } from "react-icons/fa";

export default function Service() {

    const services = [
        { id: 1, title: "Cardiology", desc: "Advanced heart care with expert cardiologists & modern equipment.", icon: <FaHeartbeat className="w-8 h-8 " /> },
        { id: 2, title: "General Medicine", desc: "Comprehensive treatment & preventive healthcare services.", icon: <FaUserMd className="w-8 h-8 " /> },
        { id: 3, title: "Emergency Care", desc: "24/7 emergency and trauma care with quick response team.", icon: <FaAmbulance className="w-8 h-8 " /> },
        { id: 4, title: "Vaccinations", desc: "Safe immunizations for children & adults.", icon: <FaSyringe className="w-8 h-8 " /> },
        { id: 5, title: "Orthopedics", desc: "Bone, joint & spine treatments with advanced surgical care.", icon: <FaBone className="w-8 h-8 " /> },
        { id: 6, title: "Neurology", desc: "Expert neurologists for brain & nerve-related disorders.", icon: <FaBrain className="w-8 h-8 " /> },
        { id: 7, title: "Maternity Care", desc: "Personalized care for pregnancy, delivery & postnatal support.", icon: <FaBaby className="w-8 h-8 " /> },
        { id: 8, title: "In-Patient Care", desc: "Modern wards, ICUs & recovery facilities for patients.", icon: <FaHospital className="w-8 h-8 " /> },
    ];

    return (
        <>
            <section className="bg-gradient-to-b from-gray-50 to-gray-100 py-16 px-6 md:px-20">
                <div className="max-w-7xl mx-auto text-center">
                    {/* Heading */}
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                        Our Multispeciality <span className='text-teal-600'>Services</span>
                    </h2>
                    <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
                        We provide world-class healthcare services across multiple specialties,
                        ensuring quality, safety, and personalized care for every patient.
                    </p>

                    {/* Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {services.map((service) => (
                            <div
                                key={service.id}
                                className="bg-white rounded-xl shadow-md hover:shadow-xl p-6 flex flex-col items-center text-center transition transform hover:-translate-y-2 duration-300"
                            >
                                {/* Icon */}
                                <div className="w-16 h-16 flex items-center justify-center text-[#2fbca6] bg-teal-50 rounded-full mb-4">
                                    {service.icon}
                                </div>
                                {/* Title */}
                                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                                    {service.title}
                                </h3>
                                {/* Description */}
                                <p className="text-sm text-gray-600">{service.desc}</p>
                            </div>
                        ))}
                    </div>

                    {/* View All Button */}
                    <div className="mt-12">
                        <button className="bg-teal-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-teal-700 transition">
                            View All Services
                        </button>
                    </div>
                </div>
            </section>
        </>
    )
}
