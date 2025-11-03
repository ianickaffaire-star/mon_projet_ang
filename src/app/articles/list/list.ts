import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ArticleService, Article } from '../article.service';

@Component({
  selector: 'list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './list.html',
  styleUrls: ['./list.css']
})
export class List implements OnInit {
  articles: Article[] = [];
  loading = true;

  constructor(
    private service: ArticleService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadArticles();
  }

  // ✅ Charge tous les articles
  loadArticles() {
    this.loading = true;
    this.service.getAll().subscribe({
      next: (data) => {
        this.articles = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('❌ Erreur lors du chargement des articles :', err);
        this.loading = false;
        alert('Impossible de charger les articles. Vérifie l’API.');
      }
    });
  }

  // ✅ Redirige vers la création
  goToAdd() {
    this.router.navigate(['/articles/new']);
  }

  // ✅ Redirige vers la page de détail
  view(id?: number) {
    if (id) this.router.navigate(['/articles', id]);
  }

  // ✅ Redirige vers la modification
  edit(id?: number) {
    if (id) this.router.navigate(['/articles', id, 'edit']);
  }

  // ✅ Suppression améliorée
  remove(id?: number) {
    if (!id) return;

    const confirmation = confirm('🗑️ Es-tu sûr de vouloir supprimer cet article ?');
    if (!confirmation) return;

    this.service.delete(id).subscribe({
      next: () => {
        // Supprime l’article localement sans recharger
        this.articles = this.articles.filter(a => a.id !== id);
        alert('✅ Article supprimé avec succès !');
      },
      error: (err) => {
        console.error('❌ Erreur lors de la suppression :', err);
        alert('❌ Une erreur est survenue lors de la suppression.');
      }
    });
  }
}
