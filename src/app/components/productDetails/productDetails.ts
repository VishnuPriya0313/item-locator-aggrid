import { Component, inject, HostListener } from '@angular/core';
import { ProductSelectionService } from '../../service/ProductSelectionService'

@Component({
  selector: 'product-details',
  standalone: true,
  templateUrl: './productDetails.html',
  styleUrl: './productDetails.css'
})
export class ProductDetails {
  private selectionService = inject(ProductSelectionService);

  selectedProduct = this.selectionService.selectedProduct;

  close(): void{
    this.selectionService.clearSelection();
  }

  @HostListener('document:keydown.escape')
  closeWithEscape(): void{
    this.close();
  }
}
