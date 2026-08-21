import { Component, inject, signal, TemplateRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PageChangedEvent, PaginationModule } from 'ngx-bootstrap/pagination';
import { MoveService } from '../../services/move.service';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { MoveDto } from '../../models/move.dto';

@Component({
  selector: 'app-move-list.component',
  imports: [
    FormsModule,
    PaginationModule
  ],
  templateUrl: './move-list.component.html',
  styleUrl: './move-list.component.scss',
})
export class MoveListComponent {
  private readonly moveService = inject(MoveService);
  private readonly router = inject(Router);
  private readonly modalService = inject(BsModalService);
  public productoNombre: string = '';

  public moves = signal<MoveDto[]>([]);

  public movesItemsPage = signal<MoveDto[]>([]);

  public moveSelected = signal<MoveDto | undefined>(undefined);

  public readonly itemsPerPage: number = 3;

  modalRef?: BsModalRef;

  ngOnInit(): void {
    this.list();
  }

  list() {
    this.moveService.getAll().subscribe({
      next: (res) => {
        console.log(res);
        this.moves.set(res);
        this.movesItemsPage.set(res.slice(0, this.itemsPerPage));
      },
      error(err) {console.error(err)},
      complete() {},
    });
  }

  search() {
    console.log(this.productoNombre);
    this.moveService.search(this.productoNombre).subscribe({
      next: (res) => {
        this.moves.set(res);
        this.movesItemsPage.set(this.moves().slice(0, this.itemsPerPage));
      },
      error(err) {},
      complete() {},
    });
  }

  new() {
    this.router.navigate(['modules/moves/details']);
  }

  clear() {
    this.productoNombre = '';
    this.search();
  }

  pageChanged(event: PageChangedEvent): void {
    const startItem = (event.page - 1) * this.itemsPerPage; //0*10->0 - 1*10->10
    const endItem = event.page * this.itemsPerPage; // 1*10->10 - 2*10->20
    this.movesItemsPage.set(this.moves().slice(startItem, endItem));
  }

  view(template: TemplateRef<void>, move: MoveDto) {
    if (move) {
      this.moveService.findById(move.id).subscribe({
        next: (res) => {
          this.moveSelected.set(res)
        },
        error: (err) => console.error('Error al buscar el registro', err),
      });
      this.modalRef = this.modalService.show(template);
    }
  }

  closeView() {
    if (!this.modalRef) {
      return;
    }
    this.modalRef.hide();
  }
}
