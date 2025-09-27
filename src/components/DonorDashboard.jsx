import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Heart, Droplets, Clock, MapPin, TrendingUp } from 'lucide-react';

export const DonorDashboard = () => {
    const { user, signOut } = useAuth();
    const userName = user?.user_metadata?.fullName || 'Donor';

    const mockDonationHistory = [
        { date: '2024-09-10', location: 'City Hospital', bloodType: 'O+', status: 'Completed' },
        { date: '2024-04-15', location: 'Community Center', bloodType: 'O+', status: 'Completed' },
        { date: '2023-10-20', location: 'Red Cross Clinic', bloodType: 'O+', status: 'Completed' },
    ];

    const mockScheduledDonations = [
        { date: '2025-01-20', location: 'Mobile Blood Drive', bloodType: 'O+', status: 'Scheduled' },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-blue-50 py-12 px-4">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Welcome, {userName}</h1>
                        <p className="text-gray-600 mt-2">Your Blood Donation Dashboard</p>
                    </div>
                    <button
                        onClick={signOut}
                        className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                    >
                        Sign Out
                    </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 flex items-center dashboard-card">
                        <Droplets className="h-8 w-8 text-red-600 mr-3" />
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900">Blood Type</h3>
                            <p className="text-2xl font-bold text-red-600">{user?.user_metadata?.bloodType || 'N/A'}</p>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 flex items-center dashboard-card">
                        <TrendingUp className="h-8 w-8 text-green-600 mr-3" />
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900">Donations Given</h3>
                            <p className="text-2xl font-bold text-green-600">{mockDonationHistory.length}</p>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 flex items-center dashboard-card">
                        <Clock className="h-8 w-8 text-blue-600 mr-3" />
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900">Scheduled Donations</h3>
                            <p className="text-2xl font-bold text-blue-600">{mockScheduledDonations.length}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg border border-gray-100 mb-8">
                    <div className="p-6 border-b border-gray-200">
                        <h2 className="text-xl font-semibold text-gray-900">My Donation History</h2>
                    </div>
                    <div className="p-6 space-y-4">
                        {mockDonationHistory.map((donation, index) => (
                            <div key={index} className="flex justify-between items-center border border-gray-200 rounded-lg p-4 dashboard-card">
                                <div className="flex items-center space-x-4">
                                    <div className="flex-shrink-0">
                                        <Heart className="h-6 w-6 text-red-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-medium text-gray-900">{donation.location}</h3>
                                        <p className="text-sm text-gray-600">
                                            {new Date(donation.date).toLocaleDateString()} • {donation.bloodType}
                                        </p>
                                    </div>
                                </div>
                                <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                    {donation.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};