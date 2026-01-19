import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iproduct } from 'src/app/model/data';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit, OnChanges {

  isInEditMode: boolean = false
  @Input() edit!: Iproduct
  @Output() emitAdd: EventEmitter<Iproduct> = new EventEmitter<Iproduct>()
  @Output() emitUpdate: EventEmitter<Iproduct> = new EventEmitter<Iproduct>()
  @ViewChild('prodForm') prodForm!: NgForm
  constructor() { }

  ngOnInit(): void {
  }
  onAdd() {
    if (this.prodForm.valid) {
      let createObj: Iproduct = {
        ...this.prodForm.value,
        id: Date.now().toString()
      }
      this.emitAdd.emit(createObj)
      this.prodForm.reset()
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['edit']['currentValue']) {
      this.prodForm.form.patchValue(changes['edit']['currentValue'])
      this.isInEditMode = true
    }
  }

  onUpdate() {
    if (this.prodForm.valid) {
      let createObj: Iproduct = {
        ...this.prodForm.value,
        id: this.edit.id
      }
      this.emitUpdate.emit(createObj)
      this.isInEditMode = false
      this.prodForm.reset()
    }
  }

}
