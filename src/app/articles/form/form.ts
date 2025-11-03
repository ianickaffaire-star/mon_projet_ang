import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ArticleService, Article } from '../article.service';

@Component({
  selector: 'form-article',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrls: ['./form.css']
})
export class Form implements OnInit {
  form!: FormGroup; // ✅ Déclarée mais pas encore initialisée
  isEdit = false;
  articleId?: number;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private service: ArticleService
  ) {}

  ngOnInit() {
    // ✅ Initialisation ici (FormBuilder dispo)
    this.form = this.fb.group({
      title: ['', Validators.required],
      desc: ['', Validators.required],
      author: ['', Validators.required],
      imgPath: ['']
    });

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEdit = true;
      this.articleId = Number(id);

      this.service.getById(this.articleId).subscribe(article => {
        this.form.patchValue({
          title: article.title,
          desc: article.desc,
          author: article.author,
          imgPath: article.imgPath
        });
      });
    }
  }

  onSubmit() {
    if (this.form.invalid) return;

    const article: Article = this.form.value as Article; // ✅ Cast sûr

    if (this.isEdit && this.articleId) {
      this.service.update(this.articleId, article).subscribe(() => {
        alert('✅ Article modifié avec succès !');
        this.router.navigate(['/articles']);
      });
    } else {
      this.service.create(article).subscribe(() => {
        alert('✅ Article ajouté avec succès !');
        this.router.navigate(['/articles']);
      });
    }
  }

  cancel() {
    this.router.navigate(['/articles']);
  }
}
