import { Component, OnInit } from '@angular/core';
import { movies } from 'src/app/const/data';
import { Imovie } from 'src/app/model/data';
import { SnackBarService } from 'src/app/service/snack-bar.service';

@Component({
  selector: 'app-movie-dashboard',
  templateUrl: './movie-dashboard.component.html',
  styleUrls: ['./movie-dashboard.component.scss']
})
export class MovieDashboardComponent implements OnInit {

  editObj!: Imovie
  movieArr: Imovie[] = movies
  constructor(private _snackBar: SnackBarService) { }

  ngOnInit(): void {
  }

  onAdd(movie: Imovie) {
    this.movieArr.unshift(movie)
    this._snackBar.snackBar(`movie added successFully`)
  }

  onRemove(id: string) {
    let value = this.movieArr.findIndex(m => m.id === id)
    if (value > -1) {
      this.movieArr.splice(value, 1)
      this._snackBar.snackBar(`movie Removed successFully`)
    }
  }
  onEdit(movie: Imovie) {
    this.editObj = movie
  }
  onUpdate(movie: Imovie) {
    let getIndex = this.movieArr.findIndex(m => m.id === movie.id)
    this.movieArr[getIndex] = movie
    this._snackBar.snackBar(`movie Update successFully`)
  }
}
