import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InfoTabsComponent } from './info-tabs';

describe('InfoTabsComponent', () => {
  let component: InfoTabsComponent;
  let fixture: ComponentFixture<InfoTabsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InfoTabsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InfoTabsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
