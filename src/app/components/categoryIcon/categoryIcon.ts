import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { IconSelection } from './categoryIconService';


@Component({
  selector: 'category-icon',
  standalone: true,
  templateUrl: './categoryIcon.html',
  styleUrl: './categoryIcon.css'
})
export class CustomCategoryIcon implements ICellRendererAngularComp {
  imagePath = '';
  category = '';

  agInit(params: any): void {
    this.category = params.value;
    this.imagePath = IconSelection(params.value);
  }

  refresh(): boolean{
    return false;
  }
}
