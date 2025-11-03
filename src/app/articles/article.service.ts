import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs'; // ✅ import de map

export interface Article {
  id?: number;
  title: string;
  desc: string;
  author: string;
  imgPath?: string;
}

@Injectable({ providedIn: 'root' })
export class ArticleService {
  private apiUrl = 'http://localhost:3000/articles'; // ✅ API locale

  constructor(private http: HttpClient) {}

  // ✅ Adapter à la structure de l’API : { code, message, data }
  getAll(): Observable<Article[]> {
    return this.http
      .get<{ code: string; message: string; data: Article[] }>(this.apiUrl)
      .pipe(map((res) => res.data));
  }

  // ✅ Même principe pour getById
  getById(id: number): Observable<Article> {
    return this.http
      .get<{ code: string; message: string; data: Article }>(
        `${this.apiUrl}/${id}`
      )
      .pipe(map((res) => res.data));
  }

  create(article: Article): Observable<Article> {
    return this.http.post<Article>(this.apiUrl, article);
  }

  update(id: number, article: Article): Observable<Article> {
    return this.http.put<Article>(`${this.apiUrl}/${id}`, article);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
