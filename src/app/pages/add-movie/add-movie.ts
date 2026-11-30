
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { MovieService } from '../../services/movie';

@Component({
  selector: 'app-add-movie',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-movie.html',
  styleUrl: './add-movie.css'
})
export class AddMovie {
  submitted = false;

  newMovie = {
    title: '',
    director: '',
    description: ''
  };

  constructor(
    private movieService: MovieService,
    private router: Router
  ) {}

  addMovie(form: NgForm): void {
    this.submitted = true;

    if (form.invalid) {
      return;
    }

    this.movieService.addItem(this.newMovie);

    form.resetForm();
    this.submitted = false;

    this.router.navigate(['/movies']);
  }
}
