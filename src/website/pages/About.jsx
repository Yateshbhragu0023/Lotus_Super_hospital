import React from 'react'
import { FaCheckCircle } from "react-icons/fa";
import about from "../../assets/IMG/d_image.png"

export default function About() {
    return (
        <>
            <section className="bg-gray-50 py-20 px-6 md:px-20">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                    {/* LEFT SIDE - Content */}
                    <div>
                        <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">
                            Doctor Appointments
                        </h2>
                        <p className="text-gray-600 mb-6">
                            Providing 24/7 healthcare appointments and medical assistance for your convenience.
                        </p>

                        <ul className="space-y-4 font-semibold text-gray-700">
                            <li className="flex items-start gap-3">
                                <FaCheckCircle className="text-[#2fbca6] mt-1" />
                                <span>Easy online booking system available anytime</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <FaCheckCircle className="text-[#2fbca6] mt-1" />
                                <span>Qualified and experienced medical professionals</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <FaCheckCircle className="text-[#2fbca6] mt-1" />
                                <span>Emergency and regular health check appointments</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <FaCheckCircle className="text-[#2fbca6] mt-1" />
                                <span>Personalized care for every patient</span>
                            </li>
                            <li className='px-4 py-2 rounded-md w-[20%] font-semibold bg-[#2fbca6] hover:bg-[#28a091] transition-all'>Book Now</li>
                        </ul>
                    </div>

                    {/* RIGHT SIDE - Image */}
                    <div className="flex justify-center">
                        <img
                            src={about}
                            alt="Doctor Appointment"
                            className="rounded-lg shadow-lg w-full max-w-2xl object-cover"
                        />
                    </div>
                </div>
            </section>
        </>
    )
}
