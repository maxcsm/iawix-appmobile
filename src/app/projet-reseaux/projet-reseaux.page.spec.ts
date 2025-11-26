import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjetReseauxPage } from './projet-reseaux.page';

describe('ProjetReseauxPage', () => {
  let component: ProjetReseauxPage;
  let fixture: ComponentFixture<ProjetReseauxPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjetReseauxPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
