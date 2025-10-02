import React from 'react'
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";

export default function Contact() {
    return (
        <>
            <section className="bg-gray-50 py-16 px-6 md:px-20">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">

                    {/* Appointment Form */}
                    <div className="bg-white shadow-lg rounded-xl p-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                            Book an Appointment
                        </h2>
                        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Name */}
                            <div className="flex flex-col">
                                <label className="text-sm font-medium text-gray-600 mb-2">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    placeholder="Enter your name"
                                    className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-teal-500 outline-none"
                                />
                            </div>

                            {/* Phone */}
                            <div className="flex flex-col">
                                <label className="text-sm font-medium text-gray-600 mb-2">
                                    Phone
                                </label>
                                <input
                                    type="tel"
                                    placeholder="Enter phone number"
                                    className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-teal-500 outline-none"
                                />
                            </div>

                            {/* Email */}
                            <div className="flex flex-col">
                                <label className="text-sm font-medium text-gray-600 mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    placeholder="Enter email address"
                                    className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-teal-500 outline-none"
                                />
                            </div>

                            {/* Department */}
                            <div className="flex flex-col">
                                <label className="text-sm font-medium text-gray-600 mb-2">
                                    Department
                                </label>
                                <select className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-teal-500 outline-none">
                                    <option>Cardiology</option>
                                    <option>Neurology</option>
                                    <option>Orthopedics</option>
                                    <option>Pediatrics</option>
                                    <option>General Medicine</option>
                                </select>
                            </div>

                            {/* Date */}
                            <div className="flex flex-col">
                                <label className="text-sm font-medium text-gray-600 mb-2">
                                    Preferred Date
                                </label>
                                <input
                                    type="date"
                                    className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-teal-500 outline-none"
                                />
                            </div>

                            {/* Time */}
                            <div className="flex flex-col">
                                <label className="text-sm font-medium text-gray-600 mb-2">
                                    Preferred Time
                                </label>
                                <input
                                    type="time"
                                    className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-teal-500 outline-none"
                                />
                            </div>

                            {/* Message */}
                            <div className="flex flex-col md:col-span-2">
                                <label className="text-sm font-medium text-gray-600 mb-2">
                                    Message
                                </label>
                                <textarea
                                    placeholder="Write your message..."
                                    rows="4"
                                    className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-teal-500 outline-none"
                                ></textarea>
                            </div>

                            {/* Submit Button */}
                            <div className="md:col-span-2">
                                <button
                                    type="submit"
                                    className="w-full bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition"
                                >
                                    Book Appointment
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Hospital Details */}
                    <div className="bg-white shadow-lg rounded-xl p-8 flex flex-col justify-center">
                        <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                            Hospital Details
                        </h3>
                        <div className="space-y-6 text-gray-700">
                            <p className="flex items-center gap-3">
                                <FaMapMarkerAlt className="text-teal-600 text-lg" />
                                Vinayak mall mg road, Diwani Crossing, near canara bank, Agra, Uttar Pradesh 282006
                            </p>
                            <p className="flex items-center gap-3">
                                <FaPhoneAlt className="text-teal-600 text-lg" />
                                +91  9690225962
                            </p>
                            <p className="flex items-center gap-3">
                                <FaEnvelope className="text-teal-600 text-lg" />
                                lotushospitalagra@gmail.com
                            </p>
                            <p className="flex items-center gap-3">
                                <FaClock className="text-teal-600 text-lg" />
                                Mon - Sat: 8:00 AM - 8:00 PM <br />
                                Sun: Emergency Only
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
