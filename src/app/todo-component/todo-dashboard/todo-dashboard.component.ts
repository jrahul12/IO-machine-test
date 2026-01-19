import { Component, OnInit } from '@angular/core';
import { todos } from 'src/app/const/data';
import { Itodo } from 'src/app/model/data';
import { SnackBarService } from 'src/app/service/snack-bar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  editObj!: Itodo
  todoArr: Itodo[] = todos
  constructor(private _snackBar:SnackBarService) { }

  ngOnInit(): void {
  }

  onAdd(todo: Itodo) {
    this.todoArr.unshift(todo)
    this._snackBar.snackBar(`todo Added SuccessFully`)
  }
  onRemove(id: string) {
    let value = this.todoArr.findIndex(t => t.id === id)
    if (value > -1) {
      this.todoArr.splice(value, 1)
    this._snackBar.snackBar(`todo Removed SuccessFully`)
    }
  }
  onEdit(todo: Itodo) {
    this.editObj = todo
  }
  onUpdate(todo: Itodo) {
    let getIndex = this.todoArr.findIndex(t => t.id === todo.id)
    this.todoArr[getIndex] = todo
    this._snackBar.snackBar(`todo Update SuccessFully`)
  }
}
