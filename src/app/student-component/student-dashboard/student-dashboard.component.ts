import { Component, OnInit } from '@angular/core';
import { students } from 'src/app/const/data';
import { Istd } from 'src/app/model/data';
import { SnackBarService } from 'src/app/service/snack-bar.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {

  editStd!: Istd
  stdArr: Istd[] = students
  constructor(private _snackBar:SnackBarService) { }

  ngOnInit(): void {
  }

  onAdd(std: Istd) {
    this.stdArr.unshift(std)
    this._snackBar.snackBar(`student Added SuccessFully`)
  }
  onRemove(id: string) {
    let value = this.stdArr.findIndex(s => s.id === id)
    if (value > -1) {
      this.stdArr.splice(value, 1)
    this._snackBar.snackBar(`student Removed SuccessFully`)
    }
  }
  onEdit(std: Istd) {
    this.editStd = std
  }
  onUpdate(std: Istd) {
    let getIndex = this.stdArr.findIndex(s => s.id === std.id)
    this.stdArr[getIndex] = std
    this._snackBar.snackBar(`student Update SuccessFully`)
  }
}
