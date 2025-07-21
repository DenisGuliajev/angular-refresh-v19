import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimeRangeSelector } from './time-range-selector';

describe('TimeRangeSelector', () => {
  let component: TimeRangeSelector;
  let fixture: ComponentFixture<TimeRangeSelector>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TimeRangeSelector]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TimeRangeSelector);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
