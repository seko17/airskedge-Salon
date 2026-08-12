import { Component } from '@angular/core';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { checkmarkCircle, construct, logoFirebase, phonePortrait } from 'ionicons/icons';

@Component({
  selector: 'app-migration-landing',
  templateUrl: './migration-landing.page.html',
  styleUrls: ['./migration-landing.page.scss'],
  standalone: true,
  imports: [
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardSubtitle,
    IonCardTitle,
    IonContent,
    IonHeader,
    IonIcon,
    IonItem,
    IonLabel,
    IonList,
    IonTitle,
    IonToolbar
  ]
})
export class MigrationLandingPage {
  readonly migrationItems = [
    'Legacy Ionic 3 source is preserved in legacy-src/',
    'Modern Angular, Ionic and Capacitor tooling is active',
    'Firebase is initialized with the current modular SDK',
    'Legacy pages can now be migrated one feature at a time'
  ];

  constructor() {
    addIcons({ checkmarkCircle, construct, logoFirebase, phonePortrait });
  }
}