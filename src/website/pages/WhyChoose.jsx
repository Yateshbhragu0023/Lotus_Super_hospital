import React from 'react'
import { FaUserShield, FaAward, FaClock, FaHospitalAlt } from "react-icons/fa";
import { MdMedicalServices } from "react-icons/md";

export default function WhyChoose() {

    const points = [
        {
            id: 1,
            title: "Trusted & Experienced Doctors",
            desc: "Our team of specialists brings decades of combined experience with advanced medical practices.",
            icon: <FaUserShield className="w-10 h-10 " />,
        },
        {
            id: 2,
            title: "State-of-the-Art Facilities",
            desc: "Equipped with modern technology and advanced diagnostic equipment for accurate treatment.",
            icon: <FaHospitalAlt className="w-10 h-10 " />,
        },
        {
            id: 3,
            title: "24/7 Emergency Services",
            desc: "Round-the-clock emergency and trauma care to ensure immediate medical attention.",
            icon: <FaClock className="w-10 h-10 " />,
        },
        {
            id: 4,
            title: "Award Winning Care",
            desc: "Recognized nationally and internationally for excellence in healthcare services.",
            icon: <FaAward className="w-10 h-10 " />,
        },
        {
            id: 5,
            title: "Comprehensive Services",
            desc: "From routine check-ups to complex surgeries, all services under one roof.",
            icon: <MdMedicalServices className="w-10 h-10 " />,
        },
    ];

    return (

        <>
            <section className="bg-gradient-to-r from-gray-50 to-gray-100 py-16 px-6 md:px-20">
                <div className="max-w-7xl mx-auto">
                    {/* Heading */}
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                            Why Choose <span className="text-teal-600">Our Hospital?</span>
                        </h2>
                        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
                            We combine medical expertise, compassion, and modern technology to provide world-class healthcare services.
                        </p>
                    </div>

                    {/* Grid */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {points.map((point) => (
                            <div
                                key={point.id}
                                className="bg-white rounded-xl shadow-md hover:shadow-xl p-6 flex flex-col items-center text-center transition transform hover:-translate-y-2 duration-300"
                            >
                                {/* Icon */}
                                <div className="w-16 h-16 flex items-center justify-center bg-teal-50 text-teal-600 rounded-full mb-4">
                                    {point.icon}
                                </div>
                                {/* Title */}
                                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                                    {point.title}
                                </h3>
                                {/* Desc */}
                                <p className="text-sm text-gray-600">{point.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
