'use client';

import { useState } from 'react';

type ServiceCategory =
  | 'Event & Space Rentals'
  | 'In-House Classes'
  | 'Elderly & Handicapped Home Care'
  | 'Shuttle Transit';

type Goal = 'Request a service for myself/family' | 'Sign up as a community volunteer' | 'Make a donation';

type Result = {
  title: string;
  description: string;
  category: ServiceCategory;
};

const serviceOptions: { id: ServiceCategory; title: string; description: string }[] = [
  {
    id: 'Event & Space Rentals',
    title: 'Event & Space Rentals',
    description: 'Book community spaces for gatherings, events, or meetings.',
  },
  {
    id: 'In-House Classes',
    title: 'In-House Classes',
    description: 'Learn new skills through our community education programs.',
  },
  {
    id: 'Elderly & Handicapped Home Care',
    title: 'Elderly & Handicapped Home Care',
    description: 'Compassionate in-home care services for those in need.',
  },
  {
    id: 'Shuttle Transit',
    title: 'Shuttle Transit',
    description: 'Reliable transportation services throughout the community.',
  },
];

const goalOptions: { id: Goal; title: string }[] = [
  { id: 'Request a service for myself/family', title: 'Request a service for myself/family' },
  { id: 'Sign up as a community volunteer', title: 'Sign up as a community volunteer' },
  { id: 'Make a donation', title: 'Make a donation' },
];

const getResults = (category: ServiceCategory | null, goal: Goal | null): Result[] => {
  const results: Result[] = [];

  if (!category || !goal) {
    return results;
  }

  results.push({
    title: 'Best Community Service',
    description: `Based on your selection, we recommend our ${category.toLowerCase()} services tailored to your goal of "${goal}".`,
    category,
  });

  if (category === 'Elderly & Handicapped Home Care') {
    results.push({
      title: 'Companionship Program',
      description: 'Additional social support services to complement your care needs.',
      category,
    });
  } else if (category === 'Event & Space Rentals') {
    results.push({
      title: 'Event Planning Assistance',
      description: 'Our team can help coordinate logistics for your upcoming event.',
      category,
    });
  } else if (category === 'In-House Classes') {
    results.push({
      title: 'Skill Development Track',
      description: 'Follow-up courses and mentorship opportunities available.',
      category,
    });
  } else if (category === 'Shuttle Transit') {
    results.push({
      title: 'Ride Scheduling Support',
      description: 'Flexible scheduling options for regular transportation needs.',
      category,
    });
  }

  return results;
};

export default function QuizPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedService, setSelectedService] = useState<ServiceCategory | null>(null);
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);

  const handleServiceSelect = (service: ServiceCategory) => {
    setSelectedService(service);
  };

  const handleGoalSelect = (goal: Goal) => {
    setSelectedGoal(goal);
  };

  const handleNext = () => {
    if (step === 1 && selectedService) {
      setStep(2);
    } else if (step === 2 && selectedGoal) {
      setStep(3);
    }
  };

  const handleRestart = () => {
    setStep(1);
    setSelectedService(null);
    setSelectedGoal(null);
  };

  const results = getResults(selectedService, selectedGoal);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Community Service Needs Finder</h1>
          <p className="text-lg text-gray-600">
            Step {step} of 3
          </p>
        </div>

        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-900 text-center mb-8">
              What community service are you looking for?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {serviceOptions.map((service) => (
                <button
                  key={service.id}
                  onClick={() => handleServiceSelect(service.id)}
                  className={`p-6 text-left rounded-lg border-2 transition-all duration-200 hover:shadow-md ${
                    selectedService === service.id
                      ? 'border-blue-500 bg-blue-50 shadow-md'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </button>
              ))}
            </div>
            <div className="flex justify-center mt-8">
              <button
                onClick={handleNext}
                disabled={!selectedService}
                className={`px-8 py-3 rounded-lg font-semibold transition-colors ${
                  selectedService
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Next
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-900 text-center mb-8">
              What is your primary goal?
            </h2>
            <div className="space-y-3">
              {goalOptions.map((goal) => (
                <button
                  key={goal.id}
                  onClick={() => handleGoalSelect(goal.id)}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 hover:shadow-md ${
                    selectedGoal === goal.id
                      ? 'border-blue-500 bg-blue-50 shadow-md'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <span className="text-lg text-gray-900">{goal.title}</span>
                </button>
              ))}
            </div>
            <div className="flex justify-center mt-8 gap-4">
              <button
                onClick={() => setStep(1)}
                className="px-6 py-3 rounded-lg font-semibold bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleNext}
                disabled={!selectedGoal}
                className={`px-8 py-3 rounded-lg font-semibold transition-colors ${
                  selectedGoal
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Get Results
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-900 text-center mb-8">
              Your Recommended Services
            </h2>
            <div className="space-y-4">
              {results.map((result, index) => (
                <div
                  key={index}
                  className="p-6 bg-white rounded-lg border-2 border-green-200 shadow-sm"
                >
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{result.title}</h3>
                  <p className="text-gray-600 mb-4">{result.description}</p>
                  <button className="px-6 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors">
                    Request This Service
                  </button>
                </div>
              ))}
            </div>
            <div className="flex justify-center mt-8">
              <button
                onClick={handleRestart}
                className="px-6 py-3 rounded-lg font-semibold bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors"
              >
                Restart Quiz
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
