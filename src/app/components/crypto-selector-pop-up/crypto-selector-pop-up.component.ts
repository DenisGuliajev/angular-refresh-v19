import {Component, inject} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import {MatButton} from '@angular/material/button';
import {MatFormField, MatLabel} from '@angular/material/input';
import {FormsModule} from '@angular/forms';
import {MatOption, MatSelect} from '@angular/material/select';
import {LiveDataRecordInterface} from '../../dictinary/live-data-record=interface';
export interface AddItemDialogData {
  title: string;
  coins: LiveDataRecordInterface[]
}

@Component({
  selector: 'app-crypto-selector-pop-up',
  imports: [
    MatDialogTitle,
    MatDialogContent,
    MatLabel,
    MatDialogActions,
    MatButton,
    FormsModule,
    MatSelect,
    MatOption,
    MatFormField
  ],
  templateUrl: './crypto-selector-pop-up.component.html',
  styleUrl: './crypto-selector-pop-up.component.scss'
})
export class CryptoSelectorPopUpComponent {
  private dialogRef = inject(MatDialogRef<CryptoSelectorPopUpComponent>);
  public data = inject(MAT_DIALOG_DATA) as AddItemDialogData;

  public selectedId = '';

  onCancel(): void {
    this.dialogRef.close();
  }

  onAdd(): void {
    if (this.selectedId) {
      this.dialogRef.close({
        name: this.selectedId
      });
    }
  }

}
