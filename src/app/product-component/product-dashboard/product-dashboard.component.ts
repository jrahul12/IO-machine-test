import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { products } from 'src/app/const/data';
import { Iproduct } from 'src/app/model/data';
import { SnackBarService } from 'src/app/service/snack-bar.service';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {

  editObj!: Iproduct
  prodArr: Iproduct[] = products
  constructor(private _snackBar: SnackBarService) { }

  ngOnInit(): void {
  }

  onAdd(prod: Iproduct) {
    this.prodArr.unshift(prod)
    this._snackBar.snackBar(`product Added SuccessFully`)
  }
  onRemove(id: string) {
    let value = this.prodArr.findIndex(p => p.id === id)
    if (value > -1) {
      this.prodArr.splice(value, 1)
      this._snackBar.snackBar(`product Removed SuccessFully`)
    }
  }
  onEdit(prod: Iproduct) {
    this.editObj = prod
  }
  onUpdate(prod: Iproduct) {
    let getIndex = this.prodArr.findIndex(p => p.id === prod.id)
    this.prodArr[getIndex] = prod
    this._snackBar.snackBar(`product Updated SuccessFully`)
  }
}
