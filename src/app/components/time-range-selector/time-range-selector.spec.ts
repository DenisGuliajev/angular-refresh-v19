import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimeRangeSellector } from './time-range-selector';

describe('TimeRangeSellector', () => {
  let component: TimeRangeSellector;
  let fixture: ComponentFixture<TimeRangeSellector>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TimeRangeSellector]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TimeRangeSellector);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
