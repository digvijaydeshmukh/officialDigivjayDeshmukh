import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ContactInfo {
  icon: string;
  title: string;
  value: string;
  link?: string;
}

interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  contactInfo: ContactInfo[] = [
    {
      icon: 'fas fa-envelope',
      title: 'Email',
      value: 'digvijay.deshmukh19@gmail.com',
      link: 'mailto:digvijay.deshmukh19@gmail.com'
    },
    {
      icon: 'fas fa-phone',
      title: 'Phone',
      value: '+91 9970713433',
      link: 'tel:+919970713433'
    },
    {
      icon: 'fas fa-map-marker-alt',
      title: 'Age & Location',
      value: '30 Years, India'
    }
  ];

  socialLinks: SocialLink[] = [
    {
      name: 'LinkedIn',
      url: 'https://in.linkedin.com/in/digvijaydeshmukh',
      icon: 'fab fa-linkedin-in'
    },
    {
      name: 'GitHub',
      url: 'https://github.com/digvijaydeshmukh',
      icon: 'fab fa-github'
    },
    {
      name: 'Portfolio',
      url: 'http://digvijaydeshmukh.s3-website.ap-south-1.amazonaws.com',
      icon: 'fas fa-globe'
    },
    {
      name: 'Blog',
      url: 'https://www.linkedin.com/in/digvijaydeshmukh/recent-activity/posts/',
      icon: 'fas fa-blog'
    }
  ];

  formData: ContactForm = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  isSubmitting = false;

  onSubmit() {
    if (this.isValidForm()) {
      this.isSubmitting = true;
      
      // Simulate form submission
      setTimeout(() => {
        this.isSubmitting = false;
        alert('Thank you for your message! I\'ll get back to you soon.');
        this.resetForm();
      }, 2000);
    }
  }

  private isValidForm(): boolean {
    return !!(this.formData.name && 
              this.formData.email && 
              this.formData.subject && 
              this.formData.message);
  }

  private resetForm() {
    this.formData = {
      name: '',
      email: '',
      subject: '',
      message: ''
    };
  }
}