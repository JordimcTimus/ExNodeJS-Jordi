import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FutbolJordiMunoz } from './futbol-jordi-munoz';

describe('FutbolJordiMunoz', () => {
  let component: FutbolJordiMunoz;
  let fixture: ComponentFixture<FutbolJordiMunoz>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FutbolJordiMunoz]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FutbolJordiMunoz);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
