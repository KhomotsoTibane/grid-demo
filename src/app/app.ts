import { Component, signal, OnInit } from '@angular/core';
import {
  GridDataResult,
  KENDO_GRID,
  PageChangeEvent,
  SelectableSettings,
  SelectionEvent,
} from '@progress/kendo-angular-grid';
import { products } from '../products';
import { Product } from '../product';
import { BehaviorSubject, Subscription } from 'rxjs';
import { orderBy, process, SortDescriptor, State } from '@progress/kendo-data-query';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [KENDO_GRID],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App implements OnInit {
  protected readonly title = signal('grid-demo');
  private itemsSub: Subscription | undefined;
  //public gridData: Product[] = products;

  public items$: BehaviorSubject<Product[]> = new BehaviorSubject<Product[]>([]);
  //public gridData: GridDataResult | undefined;
  public gridData: GridDataResult = { data: [], total: 0 };

  // public skip = 0;
  // public pageSize = 3;

  public gridState: State = {
    skip: 0,
    take: 4,
    sort: [],
    group: [],
  };

  //sort
  public sort: SortDescriptor[] = [
    {
      field: 'productName',
      dir: 'asc',
    },
  ];

  // Columns
  public columns: string[] = ['productId', 'productName', 'category.name', 'unitPrice'];
  public hiddenColumns: string[] = [];

  public selectableSettings: SelectableSettings = {
    checkboxOnly: false,
  };

  ngOnInit(): void {
    console.log(this.gridData);
    this.items$.next(products);

    this.items$.subscribe((items: Product[]) => {
      this.gridData = process(items, this.gridState);
    });
  }

  public onSelectionChange(args: SelectionEvent) {
    if (args.selectedRows && args.selectedRows.length > 0) {
      const selectedItem = args.selectedRows[0].dataItem as Product;
      console.log('Selected item:', selectedItem);
    }
  }

  // public onPageChange(args: PageChangeEvent) {
  //   this.skip = args.skip;
  //   this.refresh();
  // }

  // public onSortChange(args: SortDescriptor[]) {
  //   console.log('args', args);
  //   this.sort = args;
  //   this.refresh();
  // }

  public onDataStateChange(newState: State) {
    this.gridState = newState;
    this.refresh();
  }

  public refresh(): void {
    const allItems = this.items$.value;
    this.gridData = process(allItems, this.gridState);
  }

  // public refresh(): void {
  //   const allItems = this.items$.value;
  //   this.gridData = {
  //     data: allItems.slice(this.skip, this.skip + this.pageSize),
  //     total: allItems.length,
  //   };
  // }

  public hideColumn(field: string): void {
    this.hiddenColumns.push(field);
  }

  public restoreColumns(): void {
    this.hiddenColumns = [];
  }

  public isHidden(field: string): boolean {
    return this.hiddenColumns.includes(field);
  }
}
