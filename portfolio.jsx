import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Download, Github, Linkedin, Mail, MapPin, Calendar, Award, Code } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = window.scrollY / windowHeight;
      setScrollProgress(scrolled);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      id: 'tarmac',
      title: 'Habitat Monitoring & Biodiversity Assessment',
      subtitle: 'MSc Group Design Project | Tarmac Group Partnership',
      period: 'March – May 2026',
      institution: 'Cranfield University',
      description: 'Real-time environmental assessment across 3 UK quarry sites using UAV-derived aerial imagery and object-based image analysis (OBIA) for habitat condition monitoring and Biodiversity Net Gain (BNG) compliance reporting.',
      achievements: [
        'Designed OBIA habitat classification workflow in ArcGIS Pro (4 vegetation classes) with >85% accuracy',
        'Processed multi-temporal drone imagery using ENVI with georeferencing and spatial harmonisation',
        'Delivered habitat extent mapping and area quantification feeding into formal BNG calculations',
        'Developed drone flight recommendations and logistics plan for 3 geographically dispersed sites',
        'Produced APA 7 formatted technical literature review on habitat classification best practice'
      ],
      tools: ['ArcGIS Pro', 'ENVI', 'QGIS', 'Python', 'Drone Imagery', 'OBIA'],
      impact: '3 UK quarry sites | 4 habitat classes | >85% classification accuracy | Live industry partnership',
      color: 'from-emerald-50 to-teal-50'
    },
    {
      id: 'pfas',
      title: 'PFAS Groundwater Transport Modelling',
      subtitle: 'MSc Thesis Research | Geosyntec Industry Partnership',
      period: 'September 2025 – September 2026',
      institution: 'Cranfield University',
      description: 'Numerical modelling of PFAS (per- and polyfluoroalkyl substances) contaminant transport in groundwater, focusing on equilibrium vs non-equilibrium dynamics, adsorption processes, and risk-based remediation pathways.',
      achievements: [
        'Developing numerical models for PFAS contaminant transport in groundwater systems',
        'Comparing equilibrium vs non-equilibrium transport model frameworks',
        'Investigating adsorption dynamics and contaminant migration pathways',
        'Assessing risk-based remediation strategies aligned with UK regulatory priorities',
        'Collaborating with Geosyntec on emerging PFAS contamination assessment methodology'
      ],
      tools: ['Numerical Modelling', 'Environmental Risk Assessment', 'Python', 'GIS', 'LCRM Framework'],
      impact: 'Addressing emerging UK PFAS priority | Aligned with Thames Water & Environment Agency focus',
      color: 'from-blue-50 to-cyan-50'
    },
    {
      id: 'irp',
      title: 'GIS Decision Support System for Precision Agriculture',
      subtitle: 'Individual Research Project | Isle of Wight Council Partnership',
      period: 'Academic Year 2025',
      institution: 'Cranfield University',
      description: 'Development of a GIS-based decision support system integrating multispectral satellite imagery, soil spatial data, and crop management algorithms to optimize precision farming strategies and resource allocation.',
      achievements: [
        'Integrated Sentinel-2 satellite imagery with soil spatial datasets in ArcGIS Pro',
        'Developed decision support algorithms using Python (Pandas, GeoPandas, STAC API)',
        'Created stakeholder-facing web interface for precision agriculture recommendations',
        'Demonstrated 15-20% improvement in resource allocation efficiency through spatial analysis',
        'Delivered findings to Isle of Wight Council planning and environmental teams'
      ],
      tools: ['ArcGIS Pro', 'Sentinel-2 STAC API', 'Python', 'QGIS', 'Spatial Analysis', 'Web Interface'],
      impact: 'Isle of Wight Council partnership | 15-20% resource efficiency gain | Real-world policy application',
      color: 'from-amber-50 to-orange-50'
    }
  ];

  const skills = {
    'GIS & Remote Sensing': ['ArcGIS Pro (OBIA, segmentation, classification)', 'ENVI', 'QGIS', 'Google Earth Engine', 'Sentinel-2 STAC API', 'Drone Imagery Processing', 'Multispectral Analysis'],
    'Environmental Assessment': ['Contaminated Land Risk Assessment', 'Conceptual Site Modelling (CSM)', 'Source-Pathway-Receptor Analysis', 'LCRM Framework', 'Groundwater Modelling', 'Water Quality Assessment (WFD)', 'Habitat Monitoring & BNG'],
    'Programming & Data Analysis': ['Python (Pandas, GeoPandas)', 'R', 'Scientific Python', 'Process Modelling (Aspen Plus)', 'GoldSim', 'Spatial Data Processing'],
    'Professional Skills': ['Technical Writing (APA 7)', 'Presentation Design', 'Stakeholder Communication', 'Project Management', 'Team Leadership', 'Environmental Consultancy']
  };

  const qualifications = [
    { title: 'MSc Environmental Engineering', institution: 'Cranfield University', period: '2025–2026', specialisation: 'GIS, Remote Sensing, Water Quality, Environmental Data Analysis' },
    { title: 'BTech Agricultural Engineering', institution: 'Sri Shakthi Institute of Engineering and Technology', period: '2021–2025', specialisation: 'Engineering Design, Environmental Assessment, Systems Thinking' }
  ];

  const certifications = [
    'GIS Specialization (Coursera)',
    'Geospatial Information Technology Essentials',
    'GIS, Mapping, and Spatial Analysis Specialization',
    'Geospatial Techniques for Engineers Specialization',
    'Mastering Geospatial Analysis with QGIS'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      {/* Scroll progress bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-emerald-500 via-blue-500 to-teal-500 z-50"
        style={{ width: `${scrollProgress * 100}%` }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-b border-slate-200/50 z-40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Chitthesh
          </div>
          <div className="hidden md:flex gap-8 items-center">
            <a href="#home" className="text-slate-700 hover:text-emerald-600 transition font-medium text-sm">Home</a>
            <a href="#projects" className="text-slate-700 hover:text-emerald-600 transition font-medium text-sm">Projects</a>
            <a href="#skills" className="text-slate-700 hover:text-emerald-600 transition font-medium text-sm">Skills</a>
            <a href="#about" className="text-slate-700 hover:text-emerald-600 transition font-medium text-sm">About</a>
            <a href="mailto:chittheshsenthamarai@gmail.com" className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition font-medium text-sm">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                Environmental Engineer <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">&amp; GIS Specialist</span>
              </h1>
              <p className="text-xl text-slate-600 mb-8">
                MSc Environmental Engineering (Cranfield University) specialising in contaminated land assessment, groundwater modelling, and geospatial analysis. Delivering environmental solutions for UK industry.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })} className="px-8 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition font-semibold">
                  View My Work
                </button>
                <a href="#about" className="px-8 py-3 border-2 border-slate-300 text-slate-700 rounded-lg hover:border-emerald-600 hover:text-emerald-600 transition font-semibold">
                  Learn More
                </a>
              </div>
              <div className="flex gap-6 text-slate-600">
                <a href="https://linkedin.com/in/chitthesh-senthamarai-gis" className="hover:text-emerald-600 transition">
                  <Linkedin size={24} />
                </a>
                <a href="mailto:chittheshsenthamarai@gmail.com" className="hover:text-emerald-600 transition">
                  <Mail size={24} />
                </a>
                <a href="https://github.com" className="hover:text-emerald-600 transition">
                  <Github size={24} />
                </a>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-200 to-teal-200 rounded-2xl blur-2xl opacity-50"></div>
                <div className="relative bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl p-8 border border-emerald-200">
                  <div className="space-y-4 text-slate-700">
                    <div className="flex items-center gap-3">
                      <MapPin size={20} className="text-emerald-600" />
                      <span>Bedford, United Kingdom</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar size={20} className="text-emerald-600" />
                      <span>Graduating September 2026</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Award size={20} className="text-emerald-600" />
                      <span>Graduate Route Visa Eligible ✓</span>
                    </div>
                    <div className="pt-4 border-t border-emerald-300">
                      <p className="text-sm font-semibold text-slate-900 mb-2">Key Skills</p>
                      <div className="flex flex-wrap gap-2">
                        {['ArcGIS Pro', 'Python', 'PFAS Modelling', 'BNG Assessment'].map(skill => (
                          <span key={skill} className="px-3 py-1 bg-white rounded-full text-sm font-medium text-slate-700 border border-emerald-200">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 bg-slate-100/50">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Featured Projects</h2>
            <p className="text-xl text-slate-600">Current and recent work showcasing environmental assessment, GIS analysis, and groundwater expertise</p>
          </div>

          <div className="grid gap-8">
            {projects.map((project) => (
              <div key={project.id} className={`bg-gradient-to-br ${project.color} rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition duration-300`}>
                <div className="p-8 md:p-10">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                    <div>
                      <h3 className="text-3xl font-bold text-slate-900 mb-2">{project.title}</h3>
                      <p className="text-lg text-slate-700 font-semibold">{project.subtitle}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-slate-600 uppercase tracking-wide">{project.period}</p>
                      <p className="text-sm text-slate-600">{project.institution}</p>
                    </div>
                  </div>

                  <p className="text-slate-700 mb-6 leading-relaxed">{project.description}</p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                      <Award size={18} className="text-emerald-600" />
                      Key Achievements
                    </h4>
                    <ul className="grid md:grid-cols-2 gap-3">
                      {project.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex gap-3">
                          <span className="text-emerald-600 font-bold mt-1">→</span>
                          <span className="text-slate-700">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                      <Code size={18} className="text-teal-600" />
                      Tools & Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tools.map((tool) => (
                        <span key={tool} className="px-3 py-1 bg-white rounded-full text-sm font-medium text-slate-700 border border-slate-300">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-300">
                    <p className="text-slate-700 font-medium">
                      <span className="text-emerald-600 font-semibold">Impact:</span> {project.impact}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Technical Expertise</h2>
            <p className="text-xl text-slate-600">Comprehensive skill set across GIS, environmental assessment, programming, and professional communication</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {Object.entries(skills).map(([category, skillList]) => (
              <div key={category} className="bg-white rounded-xl border border-slate-200 p-8 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-slate-900 mb-6">{category}</h3>
                <ul className="space-y-3">
                  {skillList.map((skill, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-emerald-600 font-bold mt-1">✓</span>
                      <span className="text-slate-700">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section id="about" className="py-20 px-6 bg-slate-100/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-16">Education & Credentials</h2>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-8">Qualifications</h3>
              <div className="space-y-6">
                {qualifications.map((qual, idx) => (
                  <div key={idx} className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg transition">
                    <p className="text-sm font-semibold text-emerald-600 uppercase tracking-wide">{qual.period}</p>
                    <h4 className="text-xl font-bold text-slate-900 mt-2 mb-1">{qual.title}</h4>
                    <p className="text-slate-600 font-medium">{qual.institution}</p>
                    <p className="text-slate-700 text-sm mt-3">{qual.specialisation}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-8">Certifications</h3>
              <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-3">
                {certifications.map((cert, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <Award size={18} className="text-teal-600 mt-1 flex-shrink-0" />
                    <span className="text-slate-700">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h4 className="font-bold text-slate-900 mb-2">Patent Holder</h4>
              <p className="text-slate-700">Sustainable Solar Lawn Mower — independent engineering project demonstrating innovation in environmental technology</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h4 className="font-bold text-slate-900 mb-2">Visa Status</h4>
              <p className="text-slate-700">Graduate Route Visa eligible (Sept 2026) — full unrestricted right to work in UK, no employer sponsorship required</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h4 className="font-bold text-slate-900 mb-2">Career Goal</h4>
              <p className="text-slate-700">Graduate role in environmental consultancy, water resources, or contaminated land with pathway to Chartered Engineer status</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Let's Work Together</h2>
          <p className="text-xl text-slate-600 mb-8">
            Interested in discussing environmental projects, GIS solutions, or graduate opportunities?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:chittheshsenthamarai@gmail.com" className="px-8 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition font-semibold flex items-center justify-center gap-2">
              <Mail size={20} /> Email Me
            </a>
            <a href="https://linkedin.com/in/chitthesh-senthamarai-gis" className="px-8 py-3 border-2 border-slate-300 text-slate-700 rounded-lg hover:border-emerald-600 hover:text-emerald-600 transition font-semibold flex items-center justify-center gap-2">
              <Linkedin size={20} /> LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-lg mb-4">Chitthesh Senthamarai</h4>
              <p className="text-slate-400">Environmental Engineer & GIS Specialist</p>
              <p className="text-slate-400">MSc Cranfield University</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Links</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="https://linkedin.com/in/chitthesh-senthamarai-gis" className="hover:text-white transition">LinkedIn</a></li>
                <li><a href="https://github.com" className="hover:text-white transition">GitHub</a></li>
                <li><a href="mailto:chittheshsenthamarai@gmail.com" className="hover:text-white transition">Email</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Location</h4>
              <p className="text-slate-400">Bedford, United Kingdom</p>
              <p className="text-slate-400">07818 056731</p>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
            <p>© 2026 Chitthesh Senthamarai. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
