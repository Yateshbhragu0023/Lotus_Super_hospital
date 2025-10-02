import React from 'react'
import { FaCheckCircle } from "react-icons/fa";
import dImgae from "../../assets/IMG/D-Profile.png"
import Banner from "../../assets/IMG/Banner2.png"

export default function DoctorProfile() {
    return (
        <>
            <section className="bg-gray-100 py-20  md:px-0 px-2">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                    {/* LEFT - Doctor Image */}
                    <div className="relative flex justify-center">
                        <img
                            src={dImgae}
                            alt="Doctor"
                            className="rounded-lg shadow-lg w-full max-w-sm object-cover"
                        />
                        {/* Tag / Badge */}
                        <span className="absolute top-4 left-4 bg-teal-500 font-semibold text-white text-sm px-3 py-1 rounded-full shadow">
                            #Oncologist
                        </span>
                    </div>

                    {/* RIGHT - Content */}
                    <div>
                        <h2 className="text-3xl md:text-3xl font-bold text-gray-800 mb-6">
                            Stated Doctors
                        </h2>
                        <p className="text-gray-600 mb-8">
                            Meet our certified and professional doctors who provide world-class healthcare
                            services and medical assistance.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {/* Service 1 */}
                            <div className="flex text-2xl items-start gap-3">
                                <FaCheckCircle className="text-teal-500 mt-1" />
                                <div>
                                    <h4 className="font-semibold text-gray-800">Professional</h4>
                                    <p className="text-gray-600 text-sm">
                                        Highly qualified doctors with years of experience.
                                    </p>
                                </div>
                            </div>

                            {/* Service 2 */}
                            <div className="flex text-2xl items-start gap-3">
                                <FaCheckCircle className="text-teal-500 mt-1" />
                                <div>
                                    <h4 className="font-semibold text-gray-800">Multi-Specialist</h4>
                                    <p className="text-gray-600 text-sm">
                                        Doctors available for various healthcare services.
                                    </p>
                                </div>
                            </div>

                            {/* Service 3 */}
                            <div className="flex text-2xl items-start gap-3">
                                <FaCheckCircle className="text-teal-500 mt-1" />
                                <div>
                                    <h4 className="font-semibold text-gray-800">Certified Expertise</h4>
                                    <p className="text-gray-600 text-sm">
                                        All our doctors are certified and recognized globally.
                                    </p>
                                </div>
                            </div>

                            {/* Service 4 */}
                            <div className="flex text-2xl items-start gap-3">
                                <FaCheckCircle className="text-teal-500 mt-1" />
                                <div>
                                    <h4 className="font-semibold text-gray-800">Comprehensive Care</h4>
                                    <p className="text-gray-600 text-sm">
                                        Complete medical support for every patient’s needs.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Contact Button */}
                        <button className="mt-8 px-6 py-2 border border-teal-500 text-teal-500 rounded-lg hover:bg-teal-500 hover:text-white transition">
                            Book Now
                        </button>
                    </div>
                </div>
            </section>
            <section className="bg-gray-50 py-16 px-6 md:px-20">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                    {/* LEFT SIDE - Doctor Info */}
                    <div>
                        <span className="text-red-500 font-semibold uppercase text-sm tracking-wide">
                            Who We Are
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-3 mb-6">
                            About Hospital
                        </h2>
                        <p className="text-gray-600 mb-6">
                            The medical facilities available in Agra have also given new scope of developments to the country.
                            acknowledged is Lotus Super Specialty Hospital which is located in the prime location of the city at Diwani Chowraha.
                            Lotus Super Specialty Hospital provides all the new medical
                            amenities and health related services for their patients and promises to keep its standards lifelong.
                        </p>
                        <p className="text-gray-600 mb-8">
                            These qualities makes the hospital well known not only in the city but also in its suburbs. The entire team of Lotus Super Specialty Hospital works with full dedication to provide their patients all kinds’ medical facilities and amenities.
                        </p>
                        <button className="px-6 py-2 bg-teal-600 text-white rounded-md shadow hover:bg-teal-700 transition">
                            Book Your Visit
                        </button>
                    </div>

                    {/* RIGHT SIDE - Doctor Image */}
                    <div className="flex justify-center">
                        <img
                            src={Banner}
                            alt="Doctor"
                            className="rounded-lg shadow-lg w-full max-w-sm object-cover"
                        />
                    </div>
                </div>
            </section>
        </>
    )
}
