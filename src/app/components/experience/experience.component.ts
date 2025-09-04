import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Experience {
  title: string;
  company: string;
  period: string;
  location: string;
  description: string;
  technologies: string[];
  achievements: string[];
}

interface Education {
  degree: string;
  school: string;
  period: string;
  percentage: string;
  highlights: string[];
  gpa?: string; 
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.css'
})
export class ExperienceComponent {
  experiences: Experience[] = [
    {
      title: 'Senior Associate Technical Consultant',
      company: 'EPAM Systems',
      period: '2023 - Present (2 Years)',
      location: 'Remote',
      description: 'Leading Angular migration projects and full-stack development with AI-assisted tools. Working on Everest Reinsurance and Vanguard Retirement applications.',
      technologies: ['Angular 10-18', 'Java Spring Boot', 'Generative AI', 'MySQL', 'REST APIs'],
      achievements: [
        'Migrated 300,000+ lines of Angular code using AI tools with 60% reduction in manual effort',
        'Led Angular 10 to 18 upgrade for Everest Reinsurance Web App',
        'Developed CRUD modules for Vanguard Retirement planning application'
      ]
    },
    {
      title: 'Sr. Associate Technical Consultant',
      company: 'Synechron',
      period: 'Aug 2022 - July 2023 (1 Year)',
      location: 'Remote',
      description: 'Worked on financial services applications with focus on Angular development and backend integration.',
      technologies: ['Angular', 'Java', 'Spring Boot', 'MongoDB', 'REST APIs'],
      achievements: [
        'Delivered scalable financial web applications',
        'Improved application performance and user experience',
        'Collaborated with cross-functional teams for agile delivery'
      ]
    },
    {
      title: 'Associate Consultant',
      company: 'Capgemini',
      period: 'May 2021 - Aug 2022 (1.4 Years)',
      location: 'India',
      description: 'Full-stack development focusing on enterprise applications and client consulting.',
      technologies: ['Angular', 'Java', 'Spring Boot', 'MySQL', 'Bootstrap'],
      achievements: [
        'Delivered multiple client projects successfully',
        'Implemented responsive web applications',
        'Provided technical consulting to clients'
      ]
    },
    {
      title: 'Lead Engineer',
      company: 'HCL Technologies',
      period: 'Feb 2020 - May 2021 (1.4 Years)',
      location: 'India',
      description: 'Led development teams and worked on Western Union global money transfer platform.',
      technologies: ['Angular 8', 'AngularJS', 'HTML', 'CSS', 'Bootstrap'],
      achievements: [
        'Led team for Western Union web application development',
        'Migrated legacy AngularJS components to Angular 8',
        'Supported 50,000+ users including financial institutions and NGOs'
      ]
    },
    {
      title: 'UI Developer',
      company: 'SphereGen Technologies Pvt. Ltd',
      period: 'July 2018 - Sept 2019 (1.4 Years)',
      location: 'India',
      description: 'Focused on UI development for GlucoZone health and fitness platform.',
      technologies: ['Angular 6', 'C#', 'HTML', 'CSS', 'Bootstrap'],
      achievements: [
        'Developed GlucoZone diabetes management platform',
        'Created responsive UI for health tracking applications',
        'Implemented dynamic content rendering based on API responses'
      ]
    },
    {
      title: 'Front End Developer',
      company: 'Eccentric Infotech Pvt. Ltd',
      period: 'Feb 2017 - Jan 2018 (1 Year)',
      location: 'India',
      description: 'Started career as frontend developer, building foundational skills in web development.',
      technologies: ['JavaScript', 'HTML', 'CSS', 'Bootstrap', 'jQuery'],
      achievements: [
        'Built responsive web applications from scratch',
        'Gained expertise in frontend development fundamentals',
        'Delivered projects on time with quality standards'
      ]
    }
  ];

  education: Education[] = [
    {
      degree: 'Bachelor of Engineering (B.E) in Information Technology',
      school: 'Trinity College of Engineering and Research, Pune',
      period: '2013 - 2016',
      percentage: '64%',
      highlights: ['Information Technology', 'Engineering Fundamentals', 'Software Development']
    },
    {
      degree: 'Diploma in Information Technology',
      school: 'Government Polytechnic, Solapur',
      period: '2010 - 2013',
      percentage: '66%',
      highlights: ['Information Technology', 'Programming Basics', 'Computer Fundamentals']
    },
    {
      degree: 'Secondary School Certification',
      school: 'Maharashtra Board',
      period: '2010',
      percentage: '91.64%',
      highlights: ['Academic Excellence', 'Strong Foundation', 'Mathematics & Science']
    }
  ];
}