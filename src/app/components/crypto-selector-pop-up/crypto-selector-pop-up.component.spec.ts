import {ComponentFixture, TestBed} from '@angular/core/testing';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {NoopAnimationsModule} from '@angular/platform-browser/animations';
import {FormsModule} from '@angular/forms';
import {CryptoSelectorPopUpComponent} from './crypto-selector-pop-up.component';

describe('CryptoSelectorPopUpComponent', () => {
    let component: CryptoSelectorPopUpComponent;
    let fixture: ComponentFixture<CryptoSelectorPopUpComponent>;
  let mockDialogRef: jasmine.SpyObj<MatDialogRef<CryptoSelectorPopUpComponent>>;
  const mockDialogData = {};

  beforeEach(async () => {
    mockDialogRef = jasmine.createSpyObj('MatDialogRef', ['close']);

      await TestBed.configureTestingModule({
          imports: [CryptoSelectorPopUpComponent, NoopAnimationsModule, FormsModule],
          providers: [
              {provide: MatDialogRef, useValue: mockDialogRef},
              {provide: MAT_DIALOG_DATA, useValue: mockDialogData}
          ]
      }).compileComponents();

      fixture = TestBed.createComponent(CryptoSelectorPopUpComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
  });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should initialize with default values', () => {
    expect(component.selectedId).toBe('');
  });

  it('should call dialogRef.close() on onCancel()', () => {
    component.onCancel();
    expect(mockDialogRef.close).toHaveBeenCalledWith();
  });

  it('should call dialogRef.close() with selectedId on onAdd() if selectedId is not empty', () => {
      component.selectedId = 'crypto123';
      component.onAdd();
      expect(mockDialogRef.close).toHaveBeenCalledWith({name: 'crypto123'});
  });

    it('should not call dialogRef.close() on onAdd() if selectedId is empty', () => {
        component.selectedId = '';
        component.onAdd();
        expect(mockDialogRef.close).not.toHaveBeenCalled();
    });
});
