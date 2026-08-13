import { Injectable, signal } from "@angular/core";
import {StoredItem} from '../models/storedItem';

@Injectable({
    providedIn: 'root'
})
export class ProductSelectionService{
    private selectedProductSignal = signal<StoredItem | null>(null);

    readonly selectedProduct = this.selectedProductSignal.asReadonly();

    selectProduct(product: StoredItem): void{
        this.selectedProductSignal.set(product);
    }

    clearSelection(): void{
        this.selectedProductSignal.set(null);
    }
}