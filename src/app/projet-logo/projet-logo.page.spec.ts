import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjetLogoPage } from './projet-logo.page';

describe('ProjetLogoPage', () => {
  let component: ProjetLogoPage;
  let fixture: ComponentFixture<ProjetLogoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjetLogoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
