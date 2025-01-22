import { Component, OnInit, TemplateRef } from '@angular/core';
import { AdherentSidebarComponent } from '../adherent-sidebar/adherent-sidebar.component';
import { Livre } from '../../models/Mmed/livre';
import { LivreService } from '../../services/Smed/Livre/livre.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { NotificationComponent } from '../../notification/notification.component';

@Component({
  selector: 'app-adherent-dashboard',
  standalone: true,
  imports: [
    AdherentSidebarComponent,
    CommonModule,
    FormsModule,
    NotificationComponent,
  ],
  templateUrl: './adherent-dashboard.component.html',
  styleUrl: './adherent-dashboard.component.css',
})
export class AdherentDashboardComponent implements OnInit {
  isSidebarExpanded: boolean = false;
  livres: Livre[] = [];
  filteredLivres: Livre[] = [];
  searchBy: string = 'titre'; // Default search criterion
  searchValue: string = ''; // Input text value
  modalRef: BsModalRef;
  selectedLivre: Livre;

  constructor(
    private livreService: LivreService,
    private modalService: BsModalService
  ) {}

  ngOnInit(): void {
    this.getLivres();
  }

  getLivres(): void {
    this.livreService.getLivresList().subscribe((data) => {
      this.livres = data;
      this.filteredLivres = data; // Initialize filtered list
    });
  }

  onSearch(): void {
    if (!this.searchValue.trim()) {
      this.filteredLivres = this.livres; // Reset to full list if input is empty
      return;
    }

    this.filteredLivres = this.livres.filter((livre) =>
      livre[this.searchBy]
        .toLowerCase()
        .includes(this.searchValue.toLowerCase())
    );
  }

  openModal(empruntertemplate: TemplateRef<any>) {
    this.modalRef = this.modalService.show(empruntertemplate, {
      class: 'modal-sm',
    });
  }
  emprunter(id: number): void {
    this.livreService.getLivreById(id).subscribe((data) => {
      this.selectedLivre = data;
      console.log('you tried to loan this book: \n' + this.selectedLivre.titre);
    });

    this.modalRef.hide();
  }
  reserver(id: number): void {
    this.modalRef.hide();
  }
  decline(): void {
    this.modalRef.hide();
  }
}
