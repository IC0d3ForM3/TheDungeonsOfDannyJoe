import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Potions } from '../interface/potions';

@Injectable({ providedIn: 'root' })
export class PotionsService {
  private apiUrl = '/api/create/potion';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Potions[]> {
    return this.http.get<Potions[]>(this.apiUrl);
  }

  getByUserID(userguid: string): Observable<Potions[]> {
    return this.http.get<Potions[]>(`${this.apiUrl}?userguid=${userguid}`);
  }

  savePotion(potion: Potions): Observable<any> {
    return this.http.post<any>(this.apiUrl, potion);
  }

  updatePotion(potion: Potions): Observable<any> {
    return this.http.post<any>(this.apiUrl, potion);
  }
}
