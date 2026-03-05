import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Atelier } from '../models/atelier.model';

@Injectable({
  providedIn: 'root'
})
export class AtelierService {
  private ateliersSubject = new BehaviorSubject<Atelier[]>([]);
  public ateliers$: Observable<Atelier[]> = this.ateliersSubject.asObservable();
  private apiUrl = "http://localhost:3000/ateliers";

  constructor(private http: HttpClient) {
    this.loadAteliers();
  }

  private loadAteliers(): void {
    this.http.get<Atelier[]>(this.apiUrl).subscribe(
      (data) => this.ateliersSubject.next(data),
      (error) => console.error('Erreur lors du chargement des ateliers:', error)
    );
  }

  // Create
  addAtelier(atelier: Atelier): Observable<Atelier> {
    if (!this.validateAtelier(atelier)) {
      throw new Error('Validation failed');
    }
    return new Observable(observer => {
      this.http.post<Atelier>(this.apiUrl, atelier).subscribe(
        (data) => {
          const currentAteliers = this.ateliersSubject.value;
          this.ateliersSubject.next([...currentAteliers, data]);
          observer.next(data);
          observer.complete();
        },
        (error) => observer.error(error)
      );
    });
  }

  // Read
  getAteliers(): Observable<Atelier[]> {
    return this.ateliers$;
  }

  getAtelierById(id: string): Observable<Atelier> {
    return this.http.get<Atelier>(`${this.apiUrl}/${id}`);
  }

  // Update
  updateAtelier(id: string, updatedAtelier: Atelier): Observable<Atelier> {
    if (!this.validateAtelier(updatedAtelier)) {
      throw new Error('Validation failed');
    }
    return new Observable(observer => {
      this.http.put<Atelier>(`${this.apiUrl}/${id}`, updatedAtelier).subscribe(
        (data) => {
          const currentAteliers = this.ateliersSubject.value;
          const index = currentAteliers.findIndex(a => a.id === id);
          if (index !== -1) {
            currentAteliers[index] = data;
            this.ateliersSubject.next([...currentAteliers]);
          }
          observer.next(data);
          observer.complete();
        },
        (error) => observer.error(error)
      );
    });
  }

  // Delete
  deleteAtelier(id: string): Observable<void> {
    return new Observable(observer => {
      this.http.delete<void>(`${this.apiUrl}/${id}`).subscribe(
        () => {
          const currentAteliers = this.ateliersSubject.value;
          this.ateliersSubject.next(currentAteliers.filter(a => a.id !== id));
          observer.next();
          observer.complete();
        },
        (error) => observer.error(error)
      );
    });
  }

  // Validation
  private validateAtelier(atelier: Atelier): boolean {
    if (!atelier.id ) return false;

    // nom: obligatoire
    if (!atelier.nom) return false;

    // emailFormateur: obligatoire et email valide
    if (!atelier.emailFormateur || !this.isValidEmail(atelier.emailFormateur)) return false;

    // nbrParticipant: positif et supérieur à 15
    const nbrParticipant = Number(atelier.nbrParticipant);
    if (!nbrParticipant || nbrParticipant <= 0 || nbrParticipant <= 15) return false;

    // statut: booléen ou nombre (0 ou 1)
    if (typeof atelier.statut !== 'boolean' && typeof atelier.statut !== 'number') return false;

    return true;
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }


}
