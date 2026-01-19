import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istd, Itodo } from 'src/app/model/data';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit, OnChanges {

  isInEditMode: boolean = false
  @ViewChild('stdForm') stdForm!: NgForm
  @Output() emitAdd: EventEmitter<Istd> = new EventEmitter<Istd>()
  @Output() emiUpdate: EventEmitter<Istd> = new EventEmitter<Istd>()
  @Input() editStd!: Istd
  constructor() { }

  ngOnInit(): void {
  }
  onAdd() {
    if (this.stdForm.valid) {
      let createObj: Istd = {
        ...this.stdForm.value,
        id: Date.now().toString()
      }
      this.emitAdd.emit(createObj)
      this.stdForm.reset()
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['editStd']['currentValue']) {
      this.stdForm.form.patchValue(changes['editStd']['currentValue'])
      this.isInEditMode = true
    }
  }

  onUpdate() {
    if (this.stdForm.valid) {
      let createObj: Istd = {
        ...this.stdForm.value,
        id: this.editStd.id
      }
      this.emiUpdate.emit(createObj)
      this.isInEditMode = false
      this.stdForm.reset()
    }
  }

}
