import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Skill {
  name: string;
  level: number;
  color: string;
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css'
})
export class SkillsComponent implements OnInit {
  @ViewChild('skillsSection', { static: true }) skillsSection!: ElementRef;
  
  isVisible = false;

  skillCategories: SkillCategory[] = [
    {
      title: 'Frontend',
      skills: [
        { name: 'Angular (2-18)', level: 95, color: 'danger' },
        { name: 'JavaScript', level: 90, color: 'warning' },
        { name: 'HTML/CSS', level: 92, color: 'info' },
        { name: 'Bootstrap', level: 88, color: 'primary' },
        { name: 'Angular Material', level: 85, color: 'success' }
      ]
    },
    {
      title: 'Backend & Tools',
      skills: [
        { name: 'Java Spring Boot', level: 87, color: 'success' },
        { name: 'Python Flask', level: 80, color: 'warning' },
        { name: 'REST APIs', level: 90, color: 'info' },
        { name: 'MySQL', level: 82, color: 'primary' },
        { name: 'MongoDB', level: 78, color: 'dark' }
      ]
    },
    {
      title: 'DevOps & Cloud',
      skills: [
        { name: 'AWS Services', level: 83, color: 'warning' },
        { name: 'Docker', level: 85, color: 'info' },
        { name: 'CI/CD Bamboo', level: 80, color: 'success' },
        { name: 'Git/Bitbucket', level: 90, color: 'dark' },
        { name: 'Maven', level: 75, color: 'primary' }
      ]
    }
  ];

  otherSkills = [
    'Generative AI', 'AI Copilot', 'Swagger', 'JIRA', 'Postman', 
    'Karma/Jasmine', 'JUnit', 'Mockito', 'VS Code', 'WebStorm', 'IntelliJ'
  ];

  ngOnInit() {
    this.observeSkillsSection();
  }

  private observeSkillsSection() {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !this.isVisible) {
          this.isVisible = true;
          this.animateProgressBars();
        }
      },
      { threshold: 0.3 }
    );

    if (this.skillsSection) {
      observer.observe(this.skillsSection.nativeElement);
    }
  }

  private animateProgressBars() {
    setTimeout(() => {
      const progressBars = document.querySelectorAll('.progress-bar');
      progressBars.forEach((bar, index) => {
        setTimeout(() => {
          const width = bar.getAttribute('data-width');
          if (width) {
            (bar as HTMLElement).style.width = width + '%';
          }
        }, index * 100);
      });
    }, 200);
  }
}