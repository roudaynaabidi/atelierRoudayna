import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AtelierService } from '../../services/atelier.service';
import { Atelier } from '../../models/atelier.model';

@Component({
  selector: 'app-atelier-add',
  standalone: false,
  templateUrl: './atelier-add.component.html',
  styleUrls: ['./atelier-add.component.css']
})
export class AtelierAddComponent {
  atelier: Atelier = {
    id: '',
    nom: '',
    emailFormateur: '',
    nbrParticipant: 16,
    statut: true
  };

  errorMessage = '';

  constructor(private atelierService: AtelierService, private router: Router) {}

  submitForm(): void {
    try {
      this.atelierService.addAtelier(this.atelier).subscribe({
        next: () => {
          alert('Atelier ajouté avec succès!');
          this.resetForm();
          this.router.navigate(['/ateliers']);
        },
        error: (error) => {
          this.errorMessage = 'Erreur lors de l\'ajout: ' + error.message;
        }
      });
    } catch (error) {
      this.errorMessage = 'Erreur lors de la validation: ' + (error as Error).message;
    }
  }

  resetForm(): void {
    this.atelier = {
      id: '',
      nom: '',
      emailFormateur: '',
      nbrParticipant: 16,
      statut: true
    };
    this.errorMessage = '';
  }

  cancel(): void {
    this.router.navigate(['/ateliers']);
  }

  getErrorMessages(): string[] {
    const errors: string[] = [];

    if (!this.atelier.id ) {
      errors.push('ID doit etre string');
    }

    if (!this.atelier.nom) {
      errors.push('Le nom est obligatoire');
    }

    if (!this.atelier.emailFormateur) {
      errors.push('L\'email du formateur est obligatoire');
    } else if (!this.isValidEmail(this.atelier.emailFormateur)) {
      errors.push('L\'email du formateur doit être valide');
    }

    if (!this.atelier.nbrParticipant || this.atelier.nbrParticipant <= 0) {
      errors.push('Le nombre de participants doit être positif');
    } else if (this.atelier.nbrParticipant <= 15) {
      errors.push('Le nombre de participants doit être supérieur à 15');
    }

    return errors;
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}
