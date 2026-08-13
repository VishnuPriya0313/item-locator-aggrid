import { AgGridAngular } from 'ag-grid-angular';
import { RouterLink } from '@angular/router';
import {
  AllCommunityModule,
  ColDef,
  ColGroupDef,
  GridApi,
  GridReadyEvent,
  ModuleRegistry,
  RowClickedEvent
} from 'ag-grid-community';
import { Component, signal } from '@angular/core';
import {StoredItem} from '../../models/storedItem';
import { CustomCategoryIcon } from '../../components/categoryIcon/categoryIcon';
import { ProductSelectionService } from '../../service/ProductSelectionService';
import { ProductDetails } from '../../components/productDetails/productDetails';

ModuleRegistry.registerModules([AllCommunityModule]);

@Component({
  selector: 'items-page',
  imports: [AgGridAngular, ProductDetails, RouterLink],
  templateUrl: './itemsPage.html',
  styleUrl: './itemsPage.css'
})
export class ItemsPage{
  rowData = signal<StoredItem[]>([]);
  async ngOnInit() {

    const response = await fetch('https://dummyjson.com/products');
    const data = await response.json();
    this.rowData.set(data.products);
  }

  colDefs: (ColDef<any> | ColGroupDef<any>)[] = [
    {field: 'id', headerName: "ID"},
    {field: 'title', headerName: "Title", editable: true},
    {field: 'description', headerName: "Desc"},
    {headerName: "Price",
      children:[
        {headerName: '0-30',
          children:[
            {headerName: '0-15',
            valueGetter: (p: any) => p.data.price <= 15 ? p.data.price : ''},
            {
              headerName: '16-30',
              valueGetter: (p:any) => p.data.price <= 30 && p.data.price > 15 ? p.data.price : ''
            }
          ]
        },
        {headerName: "30-60",
          children:[
            {headerName: '30-45',
            valueGetter: (p: any) => p.data.price <= 45 && p.data.price > 30 ? p.data.price : ''},
            {
              headerName: '45-60',
              valueGetter: (p:any) => p.data.price < 60 && p.data.price > 45 ? p.data.price : ''
            }
          ]
        },
        {headerName: "60 & Above",
          valueGetter: (p: any) => p.data.price >= 60 ? p.data.price : ''
        }
      ]
    },
    {field: 'category', headerName:"Category",
      cellRenderer: CustomCategoryIcon
    }

  ];

  defaultColDef: ColDef<StoredItem> = {
    sortable: true,
    filter: true,
    flex: 1
  };

  private gridApi!: GridApi;
  onGridReady(event: GridReadyEvent): void{
    this.gridApi = event.api;
  }

  exportToCsv(): void{
    this.gridApi.exportDataAsCsv({
      fileName: 'products.csv'
    });
  }

  constructor(
    private productSelection: ProductSelectionService
  ){}

  onRowClicked(event: RowClickedEvent<StoredItem>): void{
    if(event.data){
      this.productSelection.selectProduct(event.data);
    }
  }
}
