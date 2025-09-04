import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  stats = [
    { label: 'Experience', value: '7.8+ Years', icon: 'fas fa-calendar-alt' },
    { label: 'Companies', value: '6+', icon: 'fas fa-building' },
    { label: 'Technologies', value: '20+', icon: 'fas fa-code' },
    { label: 'Projects', value: '15+', icon: 'fas fa-project-diagram' }
  ];

  services = [
    { 
      title: 'Frontend Development', 
      description: 'Modern web applications using Angular (2-18), JavaScript, HTML, CSS',
      icon: 'fab fa-angular',
      color: 'danger'
    },
    { 
      title: 'Backend Development', 
      description: 'Scalable APIs with Java Spring Boot, Python Flask, REST services',
      icon: 'fas fa-server',
      color: 'success'
    },
    { 
      title: 'Full Stack Solutions', 
      description: 'End-to-end web applications with modern architecture patterns',
      icon: 'fas fa-layer-group',
      color: 'info'
    },
    { 
      title: 'AI Integration', 
      description: 'Generative AI and AI Copilot tools for development optimization',
      icon: 'fas fa-robot',
      color: 'warning'
    }
  ];

  interests = ['Angular Migration', 'Microservices', 'AI Tools', 'Spring Boot', 'DevOps', 'AWS'];
}