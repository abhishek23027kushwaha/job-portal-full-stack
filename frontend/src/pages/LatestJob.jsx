import React from 'react';
import JobCard from './JobCard'; // Jo humne abhi banaya tha

import { useSelector } from 'react-redux';

const LatestJobs = () => {
  const { allJobs } = useSelector(store => store.job);

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      {/* 1. Heading Left Side Mein */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900">
          Latest <span className="text-indigo-600">Jobs</span>
        </h2>
        <p className="text-slate-500 mt-2">Get the most recent job openings posted today.</p>
      </div>

      {/* 2. Grid for 6 Jobs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allJobs?.length > 0 ? allJobs.slice(0, 6).map((job) => (
          <JobCard key={job._id} job={job} />
        )) : (
          <div className="col-span-full text-center py-12">
            <p className="text-slate-500">No jobs found</p>
          </div>
        )}
      </div>

      {/* 3. View All Button (Optional) */}
      <div className="mt-12 text-center">
        <button className="text-sm font-bold text-indigo-600 hover:underline">
          View all 500+ jobs &rarr;
        </button>
      </div>
    </section>
  );
};

export default LatestJobs;