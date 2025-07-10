import { Component } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { SOCIAL_LINKS, SECTION_IDS } from '../../constants';
interface VisitorData {
  visitedAt: Date;
}
@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
})
export class SidebarComponent {
  visitorCount: number = 0;
  activeSection: string = 'home';
  constructor(private firestore: AngularFirestore) {}

  ngOnInit() {
    this.addVisitor(); // Just log the visit, no check
    this.getVisitorCount();
    window.addEventListener('scroll', this.onScroll.bind(this));
  }

  async addVisitor(): Promise<void> {
    const visitor: VisitorData = {
      visitedAt: new Date(),
    };
    await this.firestore.collection('visitor_counter').add(visitor);
  }

  async getVisitorCount(): Promise<void> {
    const snapshot = await this.firestore
      .collection('visitor_counter')
      .get()
      .toPromise();
    this.visitorCount = snapshot?.size || 0;
    console.log(this.visitorCount);
  }

  goTohome() {
    const section = document.getElementById('home');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  }
  goTotech() {
    const section = document.getElementById('tech');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  }
  goToport() {
    const section = document.getElementById('port');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  }
  goTocontact() {
    const section = document.getElementById('contact');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  }
  onScroll() {
    const sectionIds = SECTION_IDS;
    for (const id of sectionIds) {
      const section = document.getElementById(id);
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) {
          this.activeSection = id;
          break;
        }
      }
    }
  }
}
