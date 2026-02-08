import { useSelector } from 'react-redux';
import useGetAllJobs from '../hooks/useGetAllJobs';
import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import FilterSidebar from '../components/FilterSidebar';
import JobCard from './JobCard';
import { useEffect } from 'react';



const Jobs = () => {
  useGetAllJobs();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const { allJobs, searchJobByText, filterRole, filterSalary } = useSelector(store => store.job);
  const [filterJobs, setFilterJobs] = useState(allJobs);
 
  useEffect(() => {
    let filtered = allJobs;

    // 1. Filter by Search Text (Title or Company or Description or Location)
    if (searchJobByText) {
      filtered = filtered.filter((job) => {
        return job.title?.toLowerCase().includes(searchJobByText.toLowerCase()) ||
               job.company?.name?.toLowerCase().includes(searchJobByText.toLowerCase()) || 
               job.description?.toLowerCase().includes(searchJobByText.toLowerCase()) ||
               job.location?.toLowerCase().includes(searchJobByText.toLowerCase());
      });
    }

    // 2. Filter by Role
    if (filterRole.length > 0) {
      filtered = filtered.filter((job) => {
        // Checking if job title includes any of the selected roles (simplified)
        return filterRole.some(role => job.title?.toLowerCase().includes(role.toLowerCase()));
      });
    }

    // 3. Filter by Salary Range
    if (filterSalary) {
      const [min, max] = filterSalary.split('-').map(Number);
      filtered = filtered.filter((job) => {
        const salary = Number(job.salary);
        if (max) {
           return salary >= min && salary <= max;
        } else {
           return salary >= min;
        }
      });
    }

    setFilterJobs(filtered);
  }, [allJobs, searchJobByText, filterRole, filterSalary]);

  return (
    <div className="bg-slate-50/30 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-8">
        
        {/* MOBILE FILTER LOGO/BUTTON - Top Section */}
        <div className="flex md:hidden items-center justify-between mb-6 bg-white p-4 rounded-2xl border border-slate-200">
          <h2 className="font-bold text-slate-900">Browse Jobs</h2>
          
          <button 
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-xl font-bold text-sm active:scale-95 transition-all"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filter
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          
          <div className="md:w-1/4">
            <FilterSidebar
              isOpen={isFilterOpen} 
              onClose={() => setIsFilterOpen(false)} 
            />
          </div>

          <div className="flex-1">
            <div className="hidden md:flex justify-between items-center mb-6">
               <h2 className="text-xl font-bold text-slate-900">Recommended Jobs ({filterJobs?.length})</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filterJobs?.length > 0 ? filterJobs.map((job) => (
                <JobCard key={job._id} job={job} />
              )) : (
                <div className="col-span-full text-center py-12">
                  <p className="text-slate-500">No jobs found matching your criteria</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Jobs;