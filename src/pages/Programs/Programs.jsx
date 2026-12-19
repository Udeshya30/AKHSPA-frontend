import React, { useState } from 'react';
import PageIntro from '../../components/PageIntro/PageIntro';
import CourseCard from '../../components/CourseCard/CourseCard';
import './Programs.scss';

const Programs = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['all', 'foundation', 'intermediate', 'advanced', 'professional'];

  const programs = [
    {
      id: 1,
      title: 'Ayurveda Fundamentals',
      description: 'Learn the core principles and philosophy of Ayurveda',
      category: 'foundation',
      difficulty: 'Beginner',
      price: 299,
      image: '/courses/fundamentals.jpg',
      duration: '8 weeks',
    },
    {
      id: 2,
      title: 'Herbal Medicine & Therapeutics',
      description: 'Deep dive into medicinal herbs and their applications',
      category: 'intermediate',
      difficulty: 'Intermediate',
      price: 499,
      image: '/courses/herbal.jpg',
      duration: '12 weeks',
    },
    {
      id: 3,
      title: 'Personalized Wellness Plans',
      description: 'Create customized health protocols for clients',
      category: 'advanced',
      difficulty: 'Advanced',
      price: 599,
      image: '/courses/wellness.jpg',
      duration: '12 weeks',
    },
    {
      id: 4,
      title: 'Digestive Health Mastery',
      description: 'Understand and treat digestive disorders',
      category: 'professional',
      difficulty: 'Advanced',
      price: 799,
      image: '/courses/digestive.jpg',
      duration: '16 weeks',
    },
    {
      id: 5,
      title: 'Seasonal Wellness Protocols',
      description: 'Adapt health practices to seasonal changes',
      category: 'intermediate',
      difficulty: 'Intermediate',
      price: 399,
      image: '/courses/seasonal.jpg',
      duration: '10 weeks',
    },
    {
      id: 6,
      title: 'Master Practitioner Certification',
      description: 'Complete professional certification program',
      category: 'professional',
      difficulty: 'Advanced',
      price: 1299,
      image: '/courses/master.jpg',
      duration: '24 weeks',
    },
  ];

  const filteredPrograms = programs.filter((program) => {
    const matchesCategory = selectedCategory === 'all' || program.category === selectedCategory;
    const matchesSearch = program.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         program.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="programs-page">
      <PageIntro
        title="Our Training Programs"
        subtitle="Choose from our comprehensive range of Ayurveda training programs"
        breadcrumb={['Home', 'Programs']}
      />

      <section className="programs-section">
        <div className="programs-container">
          <div className="programs-filter">
            <div className="filter-group">
              <label>Search Programs</label>
              <input
                type="text"
                placeholder="Search by title or keyword..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="filter-group">
              <label>Difficulty Level</label>
              <div className="category-filters">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredPrograms.length > 0 ? (
            <div className="programs-grid">
              {filteredPrograms.map((program) => (
                <CourseCard key={program.id} {...program} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <p>No programs found matching your filters. Try adjusting your search.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Programs;
