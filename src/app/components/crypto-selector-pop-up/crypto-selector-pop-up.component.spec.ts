import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CryptoSelectorPopUpComponent } from './crypto-selector-pop-up.component';

describe('CryptoSelectorPopUpComponent', () => {
  let component: CryptoSelectorPopUpComponent;
  let fixture: ComponentFixture<CryptoSelectorPopUpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CryptoSelectorPopUpComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CryptoSelectorPopUpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
