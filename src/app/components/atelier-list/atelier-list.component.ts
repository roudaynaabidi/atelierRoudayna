import { Component, OnInit } from '@angular/core';
import { Atelier } from '../../models/atelier.model';
import { AtelierService } from '../../services/atelier.service';

@Component({
  selector: 'app-atelier-list',
  standalone: false,
  templateUrl: './atelier-list.component.html',
  styleUrls: ['./atelier-list.component.css']
})
export class AtelierListComponent implements OnInit {
  ateliers: Atelier[] = [];
  selectedAtelier: Atelier | null = null;
  isEditing = false;

  constructor(private atelierService: AtelierService) {}

  ngOnInit(): void {
    this.atelierService.getAteliers().subscribe((ateliers) => {
      this.ateliers = ateliers;
    });
  }

  selectAtelier(atelier: Atelier): void {
    this.selectedAtelier = { ...atelier };
    this.isEditing = false;
  }

  deleteAtelier(id: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet atelier?')) {
      this.atelierService.deleteAtelier(id).subscribe({
        next: () => {
          this.selectedAtelier = null;
        },
        error: (error) => {
          alert('Erreur lors de la suppression: ' + error.message);
        }
      });
    }
  }

  editAtelier(): void {
    this.isEditing = true;
  }

  saveAtelier(): void {
    if (this.selectedAtelier) {
      try {
        // Convertir nbrParticipant en nombre
        this.selectedAtelier.nbrParticipant = Number(this.selectedAtelier.nbrParticipant);
        
        this.atelierService.updateAtelier(this.selectedAtelier.id, this.selectedAtelier).subscribe({
          next: (updatedAtelier) => {
            alert('Atelier modifié avec succès!');
            this.selectedAtelier = updatedAtelier; // Mettre à jour l'atelier sélectionné
            this.isEditing = false;
            // La liste se met à jour automatiquement via le BehaviorSubject
          },
          error: (error) => {
            alert('Erreur lors de la mise à jour: ' + error.message);
          }
        });
      } catch (error) {
        alert('Erreur de validation: ' + (error as Error).message);
      }
    }
  }

  cancelEdit(): void {
    this.isEditing = false;
    this.selectedAtelier = null;
  }
}
